using AccessibilityEngine.Infrastructure.Data;
using accessify_ai.AccessibilityEngine;
using accessify_ai.AccessibilityEngine.Domain.Events;
using accessify_ai.AccessibilityEngine.Infrastructure.Interfaces;
using accessify_ai.AccessibilityEngine.Infrastructure.Repositories;
using Humanizer;
using Microsoft.EntityFrameworkCore;
using Npgsql;
using Wolverine;
using Wolverine.EntityFrameworkCore;
using Wolverine.ErrorHandling;
using Wolverine.Postgresql;
using Wolverine.RabbitMQ;

var builder = Host.CreateApplicationBuilder(args);

builder.AddServiceDefaults();

builder.Services.AddHttpClient();
builder.Services.AddHttpClient("ServerApi", client =>
{
    client.BaseAddress = new Uri("https+http://server");
});
builder.Services.AddSingleton<IBrowserProvider, RemoteBrowserProvider>();
builder.Services.AddScoped<IAccessibilityScanner, ScannerEngine>();
builder.Services.AddScoped<IScanRepository, ScanRepository>();

builder.AddNpgsqlDbContext<AccessibilityEngineDbContext>("accessibility-engine-db");

var engineDbConnectionString = builder.Configuration.GetConnectionString("accessibility-engine-db");

var postgresDbString = new NpgsqlConnectionStringBuilder(engineDbConnectionString)
{
    MaxPoolSize = 30,
    ApplicationName = "accessify-ai-engine"
}.ConnectionString;

builder.Services.AddDbContextWithWolverineIntegration<AccessibilityEngineDbContext>(options =>
{
    options.UseNpgsql(postgresDbString);
});

builder.UseWolverine(opts =>
{
    opts.PersistMessagesWithPostgresql(postgresDbString);
    opts.UseEntityFrameworkCoreTransactions();

    opts.Policies.UseDurableInboxOnAllListeners();

    opts.UseRabbitMqUsingNamedConnection("messageBroker")
        .AutoProvision()
        .UseConventionalRouting(c =>
        {
            c.QueueNameForListener(type => $"accessify_engine_{type.Name}");
            c.ConfigureListeners((listener, context) =>
            {
                listener.MaximumParallelMessages(5);
            });
        });

    opts.BatchMessagesOf<PageDiscoveredEvent>(batching =>
    {
        batching.BatchSize = 5;
        batching.TriggerTime = 500.Milliseconds();
    });

    opts.Policies.OnException<NpgsqlException>()
        .RetryTimes(3).Then.MoveToErrorQueue();

    opts.Policies.OnException<HttpRequestException>()
        .RetryWithCooldown(
            1.Seconds(),
            2.Seconds(),
            5.Seconds(),
            10.Seconds(),
            15.Seconds()
        ).Then.MoveToErrorQueue();

    opts.Policies.OnException<TaskCanceledException>()
        .RetryWithCooldown(
            1.Seconds(),
            2.Seconds(),
            5.Seconds()
        ).Then.MoveToErrorQueue();
});

var host = builder.Build();

host.Run();
using AccessibilityEngine.Infrastructure.Data;
using accessify_ai.AccessibilityEngine;
using accessify_ai.AccessibilityEngine.Business.Handlers;
using accessify_ai.AccessibilityEngine.Domain.Commands;
using accessify_ai.AccessibilityEngine.Infrastructure.Interfaces;
using accessify_ai.AccessibilityEngine.Infrastructure.Repositories;
using Microsoft.EntityFrameworkCore;
using Npgsql;
using Wolverine;
using Wolverine.EntityFrameworkCore;
using Wolverine.ErrorHandling;
using Wolverine.Persistence;
using Wolverine.Postgresql;
using Wolverine.RabbitMQ;

var builder = Host.CreateApplicationBuilder(args);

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
    opts.UseEntityFrameworkCoreTransactions(TransactionMiddlewareMode.Lightweight);

    opts.Policies.UseDurableInboxOnAllListeners();

    opts.UseRabbitMqUsingNamedConnection("messageBroker")
        .AutoProvision();

    opts.ListenToRabbitQueue("accessify_engine_queue")
        .DefaultIncomingMessage<ScanWebsiteCommand>()
        .MaximumParallelMessages(5);

    opts.Policies.OnException<NpgsqlException>()
        .RetryTimes(3).Then.MoveToErrorQueue();
});

builder.Services.AddScoped<IAccessibilityScanner, ScannerEngine>();
builder.Services.AddScoped<IScanRespository, ScanRepository>();

var host = builder.Build();

/* Uncomment for local testing of playwright/axe-core
await host.StartAsync();

using (var scope = host.Services.CreateScope())
{
    var bus = scope.ServiceProvider.GetRequiredService<IMessageBus>();
    await bus.InvokeAsync(new ScanWebsiteCommand());
}
*/

host.Run();

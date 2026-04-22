using AccessibilityEngine.Infrastructure.Data;
using accessify_ai.AccessibilityEngine;
using accessify_ai.AccessibilityEngine.Domain.Commands;
using accessify_ai.AccessibilityEngine.Domain.DTOs;
using accessify_ai.AccessibilityEngine.Infrastructure.Interfaces;
using accessify_ai.AccessibilityEngine.Infrastructure.Repositories;
using Microsoft.EntityFrameworkCore;
using Npgsql;
using Wolverine;
using Wolverine.EntityFrameworkCore;
using Wolverine.ErrorHandling;
using Wolverine.Postgresql;
using Wolverine.RabbitMQ;

var builder = Host.CreateApplicationBuilder(args);

builder.Services.AddHttpClient();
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
        .AutoProvision();

    opts.ListenToRabbitQueue("accessify_engine_queue")
        .DefaultIncomingMessage<ScanWebsiteCommand>()
        .MaximumParallelMessages(5);

    opts.Policies.OnException<NpgsqlException>()
        .RetryTimes(3).Then.MoveToErrorQueue();

    opts.PublishMessage<ScanResultDto>()
        .ToRabbitQueue(""); // TODO: need to add the name of the queue. Can be found in rabbitMQ. Gonna fix this ASAP. / Vira
});

var host = builder.Build();

host.Run();
using accessify_ai.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;
using Npgsql;
using Wolverine;
using Wolverine.EntityFrameworkCore;
using Wolverine.ErrorHandling;
using Wolverine.Postgresql;
using Wolverine.RabbitMQ;

var builder = WebApplication.CreateBuilder(args);

// Add service defaults & Aspire client integrations.
builder.AddServiceDefaults();
builder.AddRedisClientBuilder("cache")
    .WithOutputCache();

// Add services to the container.
builder.Services.AddProblemDetails();

// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

var serverDbConnectionString = builder.Configuration.GetConnectionString("server-db");

var postgresDbString = new NpgsqlConnectionStringBuilder(serverDbConnectionString)
{
    MaxPoolSize = 30,
    ApplicationName = "accessify-ai-server"
}.ConnectionString;

builder.Services.AddDbContextWithWolverineIntegration<ServerDbContext>(options =>
{
    options.UseNpgsql(postgresDbString);
});

builder.Host.UseWolverine(opts =>
{
    opts.PersistMessagesWithPostgresql(postgresDbString);

    opts.UseEntityFrameworkCoreTransactions();

    // Enroll all listeners and senders into durable messaging
    opts.Policies.UseDurableInboxOnAllListeners();
    opts.Policies.UseDurableOutboxOnAllSendingEndpoints();

    // Rabbitmq as default transport. Create an exchange and queue for the server and bind them together
    opts.UseRabbitMqUsingNamedConnection("messageBroker")
    .AutoProvision()
    .BindExchange("accessify.events.exchange")
    .ToQueue("accessify_server_queue");

    // Publish all messages to the exchange and listen to the queue
    opts.PublishAllMessages().ToRabbitExchange("accessify.events.exchange");
    opts.ListenToRabbitQueue("accessify_server_queue");

    // Retry database exceptions a few times before moving to the error queue
    opts.Policies.OnException<Npgsql.NpgsqlException>()
        .RetryTimes(3).Then.MoveToErrorQueue();
});

var app = builder.Build();

// Configure the HTTP request pipeline.
app.UseExceptionHandler();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseOutputCache();

app.MapDefaultEndpoints();

app.UseFileServer();

app.Run();

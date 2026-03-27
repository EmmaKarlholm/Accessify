<<<<<<< HEAD
using Scalar.AspNetCore;
using accessify_ai.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> d25a776 (added packages and simple wolverine setup, still need to add database)
=======
using Npgsql;
>>>>>>> 9a273db (updated all packages and fixed final wolverine setup. Also fixed dbcontext to use wolverine)
=======
using Npgsql;
>>>>>>> 9a273db2ae5e930818f27042f8b3ef1faa1b26ca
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

<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
builder.AddNpgsqlDbContext<ServerDbContext>("server-db");
=======
=======
>>>>>>> 9a273db2ae5e930818f27042f8b3ef1faa1b26ca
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
<<<<<<< HEAD
>>>>>>> 9a273db (updated all packages and fixed final wolverine setup. Also fixed dbcontext to use wolverine)

=======
>>>>>>> d25a776 (added packages and simple wolverine setup, still need to add database)
=======

>>>>>>> 9a273db2ae5e930818f27042f8b3ef1faa1b26ca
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

    // Ensure Scalar's static assets are exposed so the UI can load.
    // Map static assets first so the UI route can serve its files.
    app.MapStaticAssets();

    // We are going to force it to a simple, clean path
    app.MapScalarApiReference("/scalar", options =>
    {
        options.WithOpenApiRoutePattern("/openapi/v1.json");
        // Use the official CDN bundle so the UI assets load even without local wwwroot files.
        options.WithBundleUrl("https://cdn.jsdelivr.net/npm/@scalar/api-reference");
    });
}

app.UseOutputCache();

<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD

=======
>>>>>>> 1a6359b (solved merge conflicts)
=======
>>>>>>> d25a776 (added packages and simple wolverine setup, still need to add database)
=======
>>>>>>> 9a273db2ae5e930818f27042f8b3ef1faa1b26ca
app.MapDefaultEndpoints();

//app.UseFileServer();

<<<<<<< HEAD
app.Run();
<<<<<<< HEAD
<<<<<<< HEAD
=======
app.Run();
>>>>>>> 1a6359b (solved merge conflicts)
=======
>>>>>>> d25a776 (added packages and simple wolverine setup, still need to add database)
=======
>>>>>>> 9a273db2ae5e930818f27042f8b3ef1faa1b26ca

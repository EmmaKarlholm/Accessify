<<<<<<< HEAD
using Scalar.AspNetCore;
using accessify_ai.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;
=======
>>>>>>> d25a776 (added packages and simple wolverine setup, still need to add database)
using Wolverine;
using Wolverine.EntityFrameworkCore;
using Wolverine.ErrorHandling;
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
builder.AddNpgsqlDbContext<ServerDbContext>("server-db");

=======
>>>>>>> d25a776 (added packages and simple wolverine setup, still need to add database)
builder.Host.UseWolverine(opts =>
{

    opts.UseEntityFrameworkCoreTransactions();

    // Enroll all listeners and senders into durable messaging
    opts.Policies.UseDurableInboxOnAllListeners();
    opts.Policies.UseDurableOutboxOnAllSendingEndpoints();

    // Rabbitmq as default transport
    opts.UseRabbitMqUsingNamedConnection("messageBroker").AutoProvision();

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

=======
>>>>>>> 1a6359b (solved merge conflicts)
=======
>>>>>>> d25a776 (added packages and simple wolverine setup, still need to add database)
app.MapDefaultEndpoints();

//app.UseFileServer();

<<<<<<< HEAD
app.Run();
<<<<<<< HEAD
=======
app.Run();
>>>>>>> 1a6359b (solved merge conflicts)
=======
>>>>>>> d25a776 (added packages and simple wolverine setup, still need to add database)

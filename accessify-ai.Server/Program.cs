using accessify_ai.Infrastructure.Data;
using accessify_ai.Infrastructure.Data.Interfaces;
using accessify_ai.Infrastructure.Data.Repositories;
using accessify_ai.Server.Domain.Commands.UserCommands;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Infrastructure.Data.Interfaces;
using accessify_ai.Server.Infrastructure.Data.Repositories;
using accessify_ai.Server.Infrastructure.Services;
using accessify_ai.Server.Presentation.Users;
using accessify_ai.Server.Presentation.Validators;
using accessify_ai.Server.Presentation.Websites;
using FluentValidation;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Identity;
using Microsoft.CodeAnalysis.Options;
using Microsoft.EntityFrameworkCore;
using Npgsql;
using Scalar.AspNetCore;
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

// Adding auth services

builder.Services.AddAuthorization();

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

builder.Services.AddIdentity<User, IdentityRole>(options =>
{
    options.User.RequireUniqueEmail = true;

    // Change password rules here:
    options.Password.RequiredLength = 12;
    options.Password.RequireUppercase = true;
    options.Password.RequireLowercase = true;
    options.Password.RequireDigit = true;
    options.Password.RequireNonAlphanumeric = false;

    // Lockout rules for users
    options.Lockout.DefaultLockoutTimeSpan = TimeSpan.FromMinutes(15);
    options.Lockout.MaxFailedAccessAttempts = 5;
})
.AddEntityFrameworkStores<ServerDbContext>()
.AddDefaultTokenProviders();

builder.Services.ConfigureApplicationCookie(options =>
{
    options.Cookie.Name = "accessify_auth";
    options.Cookie.HttpOnly = true;
    options.Cookie.SecurePolicy = CookieSecurePolicy.Always;
    options.Cookie.SameSite = SameSiteMode.Strict;

    options.Events.OnRedirectToLogin = context =>
    {
        context.Response.StatusCode = StatusCodes.Status401Unauthorized;
        return Task.CompletedTask;
    };
    options.Events.OnRedirectToAccessDenied = context =>
    {
        context.Response.StatusCode = StatusCodes.Status403Forbidden;
        return Task.CompletedTask;
    };
});

// Add FluentValidation validators
builder.Services.AddValidatorsFromAssemblyContaining<CreateUserRequestValidator>();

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

    // Listen to server queue for incoming messages
    opts.ListenToRabbitQueue("accessify_server_queue");

    // Retry database exceptions a few times before moving to the error queue
    opts.Policies.OnException<Npgsql.NpgsqlException>()
        .RetryTimes(3).Then.MoveToErrorQueue();

    // Register local commands
    opts.PublishMessage<CreateUserCommand>()
        .Locally();
});

// Scoped services

builder.Services.AddScoped<IUserRepository, UserRepository>();
builder.Services.AddScoped<IWebsiteRepository, WebsiteRepository>();

// Singleton services

builder.Services.AddSingleton<IEmailService, EmailService>();

var app = builder.Build();

app.UseAuthentication();
app.UseAuthorization();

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

app.MapDefaultEndpoints();

app.MapUserEndpoints();
app.MapWebsiteEndpoints();

app.UseFileServer();

app.Run();

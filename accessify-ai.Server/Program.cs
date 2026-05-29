using accessify_ai.Infrastructure.Data;
using accessify_ai.Infrastructure.Data.Interfaces;
using accessify_ai.Infrastructure.Data.Repositories;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Infrastructure.Data.Interfaces;
using accessify_ai.Server.Infrastructure.Data.Repositories;
using accessify_ai.Server.Infrastructure.Services;
using accessify_ai.Server.Presentation.Users;
using accessify_ai.Server.Presentation.Validators;
using accessify_ai.Server.Presentation.Websites;
using FluentValidation;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Npgsql;
using Scalar.AspNetCore;
using Wolverine;
using Wolverine.EntityFrameworkCore;
using Wolverine.ErrorHandling;
using Wolverine.Postgresql;
using Wolverine.RabbitMQ;
using System.Security.Claims;
using System.Threading.RateLimiting;
using accessify_ai.Server.Presentation.Scanners;
using accessify_ai.Crawler.Domain.Commands.CrawlerCommands;
using accessify_ai.Server.Domain.Commands.CrawlerCommands;
using Humanizer;
using accessify_ai.Server.Domain.Commands.ScannerCommands;

var builder = WebApplication.CreateBuilder(args);

builder.AddServiceDefaults();

builder.AddRedisClientBuilder("cache")
    .WithOutputCache();

builder.Services.AddProblemDetails();

builder.Services.AddAuthorization();

builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;

    options.AddPolicy("WebsiteAddRateLimit", httpContext =>
    {
        var userId = httpContext.User.FindFirstValue(ClaimTypes.NameIdentifier)
                     ?? httpContext.Connection.RemoteIpAddress?.ToString()
                     ?? "anonymous";

        return RateLimitPartition.GetSlidingWindowLimiter(userId, _ =>
            new SlidingWindowRateLimiterOptions
            {
                PermitLimit = 5,
                Window = TimeSpan.FromSeconds(60),
                SegmentsPerWindow = 6,
                QueueProcessingOrder = QueueProcessingOrder.OldestFirst,
                QueueLimit = 0
            });
    });
});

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

    options.Password.RequiredLength = 12;
    options.Password.RequireUppercase = true;
    options.Password.RequireLowercase = true;
    options.Password.RequireDigit = true;
    options.Password.RequireNonAlphanumeric = false;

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
    options.Cookie.SameSite = SameSiteMode.Lax;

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

builder.Services.AddValidatorsFromAssemblyContaining<CreateUserRequestValidator>();

builder.Host.UseWolverine(opts =>
{
    opts.PersistMessagesWithPostgresql(postgresDbString);
    opts.UseEntityFrameworkCoreTransactions();

    opts.Policies.UseDurableInboxOnAllListeners();
    opts.Policies.UseDurableOutboxOnAllSendingEndpoints();
    opts.Policies.UseDurableLocalQueues();

    opts.UseRabbitMqUsingNamedConnection("messageBroker")
        .AutoProvision()
        .UseConventionalRouting(c =>
        {
            // Exclude saga types, this prevents doubling of messages
            c.ExcludeTypes(t =>
                t == typeof(ScanProgressCommand) ||
                t == typeof(LinksDiscoveredCommand) ||
                t == typeof(StartScannerSagaCommand) ||
                t == typeof(StartCrawlSagaCommand) ||
                t == typeof(VerifyScanCompletionCommand) ||
                t == typeof(VerifyCrawlCompletionCommand) ||
                t == typeof(CrawlCompletedCommand) ||
                t == typeof(FinalizeScanJobCommand));
        });

    opts.Policies.OnException<Npgsql.NpgsqlException>()
        .RetryTimes(3).Then.MoveToErrorQueue();

    opts.Policies.OnException<ObjectDisposedException>()
        .RetryWithCooldown(
            200.Milliseconds(), 500.Milliseconds(), 1.Seconds()
        ).Then.MoveToErrorQueue();

    opts.PublishMessage<StartCrawlCommand>()
        .ToRabbitQueue("accessify_seed_queue");

    opts.ListenToRabbitQueue("accessify_server_queue")
    .DefaultIncomingMessage<AddSubPageCommand>()
    .MaximumParallelMessages(5);

    opts.MessagePartitioning
        .UseInferredMessageGrouping()
        .PublishToPartitionedLocalMessaging("saga_updates", 4, topology =>
        {
            topology.MessagesImplementing<LinksDiscoveredCommand>();
            topology.MessagesImplementing<ScanProgressCommand>();
            topology.MessagesImplementing<CrawlCompletedCommand>();
            topology.MessagesImplementing<VerifyScanCompletionCommand>();
        });

    opts.Policies.OnException<Wolverine.SagaConcurrencyException>()
        .RetryWithCooldown(
            50.Milliseconds(), 100.Milliseconds(), 250.Milliseconds(),
            500.Milliseconds(), 1.Seconds(), 2.Seconds(),
            5.Seconds(), 5.Seconds(), 5.Seconds(), 5.Seconds()
        ).Then.Requeue();

    opts.Policies.OnException<Microsoft.EntityFrameworkCore.DbUpdateConcurrencyException>()
        .RetryWithCooldown(
            50.Milliseconds(), 100.Milliseconds(), 250.Milliseconds(),
            500.Milliseconds(), 1.Seconds(), 2.Seconds(),
            5.Seconds(), 5.Seconds(), 5.Seconds(), 5.Seconds()
        ).Then.Requeue();

    opts.Policies.OnException<Microsoft.EntityFrameworkCore.DbUpdateException>()
        .RetryWithCooldown(
            50.Milliseconds(), 100.Milliseconds(), 250.Milliseconds(),
            500.Milliseconds(), 1.Seconds(), 2.Seconds(),
            5.Seconds(), 5.Seconds(), 5.Seconds(), 5.Seconds()
        ).Then.Requeue();

});

builder.Services.AddScoped<IUserRepository, UserRepository>();
builder.Services.AddScoped<IWebsiteRepository, WebsiteRepository>();
builder.Services.AddScoped<IScanRepository, ScanRepository>();

builder.Services.AddSingleton<IEmailService, EmailService>();

builder.Services.AddHybridCache();

var app = builder.Build();

app.UseAuthentication();
app.UseAuthorization();

app.UseRateLimiter();
app.UseExceptionHandler();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();

    app.MapStaticAssets();

    app.MapScalarApiReference("/scalar", options =>
    {
        options.WithOpenApiRoutePattern("/openapi/v1.json");
        options.WithBundleUrl("https://cdn.jsdelivr.net/npm/@scalar/api-reference");
    });
}

app.UseOutputCache();

app.MapDefaultEndpoints();

app.MapUserEndpoints();
app.MapWebsiteEndpoints();
app.MapScannerEndpoints();

app.UseFileServer();

app.Run();
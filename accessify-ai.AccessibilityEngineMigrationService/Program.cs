using accessify_ai.AccessibilityEngineMigrationService;
using accessify_ai.Infrastructure.Data;

var builder = Host.CreateApplicationBuilder(args);

// Register the actual dbcontext when we have it, for now using the one from infrastructure as a placeholder
builder.AddNpgsqlDbContext<AccessifyDbContext>("AccessifyDbContext");

builder.Services.AddHostedService<Worker>();

var host = builder.Build();
host.Run();

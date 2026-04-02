using accessify_ai.AccessibilityEngineMigrationService;
using AccessibilityEngine.Infrastructure.Data;

var builder = Host.CreateApplicationBuilder(args);

builder.AddNpgsqlDbContext<AccessibilityEngineDbContext>("accessibility-engine-db");

builder.Services.AddHostedService<Worker>();

var host = builder.Build();
host.Run();

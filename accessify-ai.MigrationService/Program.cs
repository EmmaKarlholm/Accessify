using accessify_ai.MigrationService;
using accessify_ai.Infrastructure;
using accessify_ai.Infrastructure.Data;

var builder = Host.CreateApplicationBuilder(args);

builder.AddNpgsqlDbContext<AccessifyDbContext>("accesify-db");
builder.Services.AddHostedService<Worker>();

var host = builder.Build();
host.Run();

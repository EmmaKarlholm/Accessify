using accessify_ai.CrawlerMigrationService;
using accessify_ai.Infrastructure.Data;

var builder = Host.CreateApplicationBuilder(args);

builder.AddNpgsqlDbContext<CrawlerDbContext>("crawler-db");

builder.Services.AddHostedService<Worker>();

var host = builder.Build();
host.Run();

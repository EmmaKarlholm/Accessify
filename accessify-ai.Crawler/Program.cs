using accessify_ai.Infrastructure.Data;
using accessify_ai.Crawler;
using Microsoft.EntityFrameworkCore;

var builder = Host.CreateApplicationBuilder(args);
builder.Services.AddHostedService<Worker>();

builder.AddNpgsqlDbContext<CrawlerDbContext>("crawler-db");

var host = builder.Build();
host.Run();

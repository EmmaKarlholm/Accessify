using accessify_ai.AccessibilityEngine;
using accessify_ai.Infrastructure;
using accessify_ai.Infrastructure.Data;

var builder = Host.CreateApplicationBuilder(args);
builder.Services.AddHostedService<Worker>();

builder.AddNpgsqlDbContext<AccessifyDbContext>("accessify-db");

var host = builder.Build();
host.Run();

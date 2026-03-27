using AccessibilityEngine.Infrastructure.Data;
using AccessibilityEngine;
using Microsoft.EntityFrameworkCore;
using accessify_ai.AccessibilityEngine;

var builder = Host.CreateApplicationBuilder(args);
builder.Services.AddHostedService<Worker>();

builder.AddNpgsqlDbContext<AccessibilityEngineDbContext>("accessibility-engine-db");

var host = builder.Build();
host.Run();

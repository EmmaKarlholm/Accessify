using AccessibilityEngine.Infrastructure.Data;
using AccessibilityEngine;
using Microsoft.EntityFrameworkCore;
using accessify_ai.AccessibilityEngine;

var builder = Host.CreateApplicationBuilder(args);
builder.Services.AddHostedService<Worker>();

builder.Services.AddDbContext<AccessibilityEngineDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("AccessibilityEngineDb")));

var host = builder.Build();
host.Run();

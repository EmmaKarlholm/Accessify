using accessify_ai.Infrastructure.Data;
using accessify_ai.Crawler;
using Microsoft.EntityFrameworkCore;

var builder = Host.CreateApplicationBuilder(args);
builder.Services.AddHostedService<Worker>();

builder.Services.AddDbContext<CrawlerDbContext>(options =>
	options.UseNpgsql(builder.Configuration.GetConnectionString("CrawlerDb")));

var host = builder.Build();
host.Run();

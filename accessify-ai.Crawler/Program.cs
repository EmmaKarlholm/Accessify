using accessify_ai.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;
using Wolverine;
using Wolverine.Postgresql;
using Wolverine.EntityFrameworkCore;
using Wolverine.RabbitMQ;
using Wolverine.ErrorHandling;
using Npgsql;
using accessify_ai.Crawler;
using accessify_ai.Crawler.Domain.Commands;
using Wolverine.Persistence;
using Wolverine.Configuration;

var builder = Host.CreateApplicationBuilder(args);

builder.AddNpgsqlDbContext<CrawlerDbContext>("crawler-db");
// TODO enable logging
var crawlerDbConnectionString = builder.Configuration.GetConnectionString("crawler-db");

var postgresDbString = new NpgsqlConnectionStringBuilder(crawlerDbConnectionString)
{
    MaxPoolSize = 30,
    ApplicationName = "accessify-ai-crawler"
}.ConnectionString;

builder.Services.AddDbContextWithWolverineIntegration<CrawlerDbContext>(options =>
{
    options.UseNpgsql(postgresDbString);
});

builder.Services.AddScoped<IWebsiteRepository, WebsiteRepository>();

builder.UseWolverine(opts =>
{
    opts.PersistMessagesWithPostgresql(postgresDbString);
    opts.UseEntityFrameworkCoreTransactions(TransactionMiddlewareMode.Lightweight);

    opts.Policies.UseDurableInboxOnAllListeners();
    opts.Policies.UseDurableOutboxOnAllSendingEndpoints();

    opts.UseRabbitMqUsingNamedConnection("messageBroker")
        .AutoProvision();

    opts.ListenToRabbitQueue("accessify_crawler_queue")
        .DefaultIncomingMessage<CrawlPageCommand>()
        .MaximumParallelMessages(5);

    opts.ListenToRabbitQueue("accessify_seed_queue")
        .DefaultIncomingMessage<StartCrawlCommand>();

    opts.PublishMessage<CrawlPageCommand>()
        .ToRabbitQueue("accessify_crawler_queue");

    opts.Policies.OnException<Npgsql.NpgsqlException>()
        .RetryTimes(3).Then.MoveToErrorQueue();
});

// Default config for crawler. We have an identifier and make sure to not wait forever for a request.
builder.Services.AddHttpClient<CrawlerEngine>(client =>
{
    client.DefaultRequestHeaders.Add("User-Agent", "AccessifyCrawler/1.0");
    client.Timeout = TimeSpan.FromSeconds(10);
}).ConfigurePrimaryHttpMessageHandler(() => new SocketsHttpHandler
{
    AutomaticDecompression = System.Net.DecompressionMethods.All,
    AllowAutoRedirect = true,
    MaxConnectionsPerServer = 100
});


builder.Services.AddDbContextWithWolverineIntegration<CrawlerDbContext>(options =>
{
    options.UseNpgsql(postgresDbString);
});

builder.UseWolverine(opts =>
{
    opts.PersistMessagesWithPostgresql(postgresDbString);
    opts.UseEntityFrameworkCoreTransactions(TransactionMiddlewareMode.Lightweight);

    opts.Policies.UseDurableInboxOnAllListeners();
    opts.Policies.UseDurableOutboxOnAllSendingEndpoints();

    opts.UseRabbitMqUsingNamedConnection("messageBroker")
        .AutoProvision();

    opts.ListenToRabbitQueue("accessify_crawler_queue")
        .DefaultIncomingMessage<CrawlPageCommand>()
        .MaximumParallelMessages(5);

    opts.ListenToRabbitQueue("accessify_seed_queue")
        .DefaultIncomingMessage<StartCrawlCommand>();

    opts.PublishMessage<CrawlPageCommand>()
        .ToRabbitQueue("accessify_crawler_queue");

    opts.Policies.OnException<Npgsql.NpgsqlException>()
        .RetryTimes(3).Then.MoveToErrorQueue();
});

// Default config for crawler. We have an identifier and make sure to not wait forever for a request.
builder.Services.AddHttpClient<CrawlerEngine>(client =>
{
    client.DefaultRequestHeaders.Add("User-Agent", "AccessifyCrawler/1.0");
    client.Timeout = TimeSpan.FromSeconds(10);
}).ConfigurePrimaryHttpMessageHandler(() => new SocketsHttpHandler
{
    AutomaticDecompression = System.Net.DecompressionMethods.All,
    AllowAutoRedirect = true,
    MaxConnectionsPerServer = 100
});

var host = builder.Build();

host.Run();

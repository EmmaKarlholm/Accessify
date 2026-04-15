using accessify_ai.Crawler;
using accessify_ai.Crawler.Domain.Commands;
using accessify_ai.Infrastructure.Data;
using Crawler.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Wolverine;
using Wolverine.Attributes;

public class StartCrawlHandler
{
    [Transactional]
    public static async Task Handle(
        StartCrawlCommand cmd,
        IWebsiteRepository websiteRepository,
        IMessageBus bus,
        ILogger<StartCrawlHandler> logger
    )
    {
        // Create parent page
        var targetId = Guid.NewGuid();
        var crawlTarget = new CrawlTarget
        {
            Id = targetId,
            BaseUrl = cmd.BaseUrl.AbsoluteUri,
        };

        websiteRepository.CreateCrawlAsync(crawlTarget, CancellationToken.None);

        logger.LogInformation("Created crawl target with ID {TargetId} for URL {BaseUrl}", targetId, cmd.BaseUrl);

        await bus.PublishAsync(new CrawlPageCommand(
            targetId,
            cmd.BaseUrl,
            cmd.DepthRemaining
        ));
    }
}
using accessify_ai.Crawler;
using accessify_ai.Crawler.Domain.Commands;
using accessify_ai.Infrastructure.Data;
using Crawler.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Wolverine;
using Wolverine.Attributes;

public class CrawlPageHandler
{
    [Transactional]
    public static async Task Handle(
        CrawlPageCommand cmd,
        CrawlerEngine engine,
        CrawlerDbContext dbContext,
        IMessageBus bus,
        ILogger<CrawlPageHandler> logger
    )
    {
        // TODO: Move to repository
        // Check if it already has been crawled for this crawl job
        var alreadyCrawled = await dbContext.Set<SubPage>()
        .AnyAsync(s => s.CrawlTargetId == cmd.CrawlTargetId && s.Url == cmd.CrawlTargetUrl.AbsolutePath);

        if (alreadyCrawled)
        {
            logger.LogInformation("Page already crawled: {Url}", cmd.CrawlTargetUrl.AbsolutePath);
            return;
        }

        var newSubPage = new SubPage
        {
            Id = Guid.NewGuid(),
            CrawlTargetId = cmd.CrawlTargetId,
            Url = cmd.CrawlTargetUrl.AbsolutePath,
            IsCrawled = true,
            DiscoveredAtDepth = cmd.DepthRemaining
        };

        dbContext.Add(newSubPage);

        // Check depth limit
        if (cmd.DepthRemaining <= 0)
        {
            return;
        }

        // Fetch pages
        var extractedLinks = await engine.ExtractLinksAsync(cmd.CrawlTargetUrl);

        logger.LogInformation("Crawled page: {Url}, found {LinkCount} links", cmd.CrawlTargetUrl.AbsoluteUri, extractedLinks.Count);

        // Add new pages to queue
        foreach (var link in extractedLinks.Distinct())
        {
            if (link.Host == cmd.CrawlTargetUrl.Host)
            {
                await bus.PublishAsync(new CrawlPageCommand(
                    cmd.CrawlTargetId,
                    link,
                    cmd.DepthRemaining - 1
                ));
            }
        }
    }
}
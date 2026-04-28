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
        IWebsiteRepository websiteRepository,
        IMessageBus bus,
        ILogger<CrawlPageHandler> logger
    )
    {
        // Check if it already has been crawled for this crawl job, this just makes sure that if a page is linked multiple times, it won't be crawled multiple times.
        var alreadyCrawled = await websiteRepository
        .HasSubPageBeenCrawledAsync(cmd.CrawlTargetId, cmd.CrawlTargetUrl.AbsolutePath, CancellationToken.None);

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
        };

        websiteRepository.CreateSubPageAsync(newSubPage, CancellationToken.None);

        // Check depth limit
        if (cmd.DepthRemaining <= 0)
        {
            return;
        }

        // Fetch pages
        var extractedLinks = await engine.ExtractLinksAsync(cmd.CrawlTargetUrl);

        logger.LogInformation("Crawled page: {Url}, found {LinkCount} links", cmd.CrawlTargetUrl.AbsoluteUri, extractedLinks.Count);

        // TODO: Send links to server

        // Add new pages to queue
        foreach (var link in extractedLinks.Distinct())
        {
            if (link.Host == cmd.CrawlTargetUrl.Host)
            {
                // Send message to trigger crawl of subpage
                await bus.PublishAsync(new CrawlPageCommand(
                    cmd.CrawlTargetId,
                    link,
                    cmd.DepthRemaining - 1
                ));

                // Send message to add subpage to server
                await bus.PublishAsync(new AddSubPageCommand(
                   cmd.CrawlTargetId,
                   link,
                   cmd.DepthRemaining - 1
               ));
            }
        }
    }
}
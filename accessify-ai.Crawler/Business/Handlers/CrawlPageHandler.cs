using accessify_ai.Crawler;
using accessify_ai.Crawler.Domain.Commands;
using Crawler.Domain.Entities;
using StackExchange.Redis;
using Wolverine;
using Wolverine.Attributes;

public class CrawlPageHandler
{
    [Transactional]
    public static async Task<OutgoingMessages> Handle(
        CrawlPageCommand cmd,
        CrawlerEngine engine,
        IWebsiteRepository websiteRepository,
        IConnectionMultiplexer multiplexer,
        ILogger<CrawlPageHandler> logger
    )
    {
        var messages = new OutgoingMessages();
        var db = multiplexer.GetDatabase();

        // Check if it already has been crawled for this crawl job, this just makes sure that if a page is linked multiple times, it won't be crawled multiple times.
        var alreadyCrawled = await websiteRepository
        .HasSubPageBeenCrawledAsync(cmd.CrawlTargetId, cmd.CrawlTargetUrl.AbsoluteUri, CancellationToken.None);

        if (alreadyCrawled)
        {
            // Still return so that job progress gets updated
            logger.LogInformation("Page already crawled: {Url}", cmd.CrawlTargetUrl.AbsoluteUri);
            messages.Add(new AddSubPageCommand(
                cmd.JobId,
                cmd.CrawlTargetId,
                cmd.WebsiteId,
                cmd.UserId,
                cmd.ScanId,
                cmd.PolishedScanResultId,
                new List<Uri>(),
                cmd.DepthRemaining - 1
            ));
            return messages;
        }

        var newSubPage = new SubPage
        {
            Id = Guid.NewGuid(),
            CrawlTargetId = cmd.CrawlTargetId,
            Url = cmd.CrawlTargetUrl.AbsoluteUri,
        };

        await websiteRepository.CreateSubPageAsync(newSubPage, CancellationToken.None);

        // Check depth limit
        if (cmd.DepthRemaining <= 0)
        {
            messages.Add(new AddSubPageCommand(
                cmd.JobId,
                cmd.CrawlTargetId,
                cmd.WebsiteId,
                cmd.UserId,
                cmd.ScanId,
                cmd.PolishedScanResultId,
                new List<Uri>(),
                cmd.DepthRemaining - 1
            ));
            return messages;
        }

        // Fetch pages
        var extractedLinks = await engine.ExtractLinksAsync(cmd.CrawlTargetUrl);

        logger.LogInformation("Crawled page: {Url}, found {LinkCount} links", cmd.CrawlTargetUrl.AbsoluteUri, extractedLinks.Count);

        var validLinks = extractedLinks
        .Where(link => link.IsAbsoluteUri)
        .Where(link => link.Host == cmd.CrawlTargetUrl.Host)
        .Distinct()
        .ToList();

        var newLinks = new List<Uri>();
        foreach (var link in validLinks)
        {
            var exists = await websiteRepository
            .HasSubPageBeenCrawledAsync(cmd.CrawlTargetId, link.AbsoluteUri, CancellationToken.None);

            if (!exists)
            {
                // Only enqueue once per crawl target + url.
                var queuedKey = $"crawl_queued:{cmd.CrawlTargetId}:{link.AbsoluteUri}";
                var queued = await db.StringSetAsync(
                    queuedKey,
                    "1",
                    TimeSpan.FromDays(1),
                    When.NotExists
                );

                if (queued)
                {
                    newLinks.Add(link);
                }
            }
        }

        if (!newLinks.Any())
        {
            messages.Add(new AddSubPageCommand(
                cmd.JobId,
                cmd.CrawlTargetId,
                cmd.WebsiteId,
                cmd.UserId,
                cmd.ScanId,
                cmd.PolishedScanResultId,
                new List<Uri>(),
                cmd.DepthRemaining - 1
            ));
            return messages;
        }

        // Send links to server
        messages.Add(new AddSubPageCommand(
            cmd.JobId,
            cmd.CrawlTargetId,
            cmd.WebsiteId,
            cmd.UserId,
            cmd.ScanId,
            cmd.PolishedScanResultId,
            newLinks,
            cmd.DepthRemaining - 1
            ));

        // Add new pages to queue
        foreach (var link in newLinks)
        {
            // Send message to trigger crawl of subpage
            messages.Add(new CrawlPageCommand(
                cmd.JobId,
                cmd.CrawlTargetId,
                cmd.WebsiteId,
                cmd.UserId,
                cmd.ScanId,
                cmd.PolishedScanResultId,
                link,
                cmd.DepthRemaining - 1
            ));
        }

        return messages;
    }
}
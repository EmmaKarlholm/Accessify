using accessify_ai.Crawler.Domain.Commands;
using Crawler.Domain.Entities;
using Wolverine.Attributes;

public class StartCrawlHandler
{
    [Transactional]
    public static async Task<CrawlPageCommand> Handle(
        StartCrawlCommand cmd,
        IWebsiteRepository websiteRepository,
        ILogger<StartCrawlHandler> logger
    )
    {
        // Create parent page
        var targetId = Guid.NewGuid();
        var crawlTarget = new CrawlTarget
        {
            Id = targetId,
            WebsiteId = cmd.WebsiteId,
            BaseUrl = cmd.BaseUrl.AbsoluteUri,
        };

        websiteRepository.CreateCrawlAsync(crawlTarget, CancellationToken.None);

        logger.LogInformation("Created crawl target with ID {TargetId} for URL {BaseUrl}", targetId, cmd.BaseUrl);

        return new CrawlPageCommand(
            cmd.JobId,
            targetId,
            cmd.WebsiteId,
            cmd.UserId,
            cmd.ScanId,
            cmd.PolishedScanResultId,
            cmd.BaseUrl,
            cmd.DepthRemaining
        );
    }
}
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
            cmd.BaseUrl,
            cmd.DepthRemaining
        );
    }
}
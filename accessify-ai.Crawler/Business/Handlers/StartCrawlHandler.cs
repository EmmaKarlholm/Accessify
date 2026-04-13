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
        CrawlerDbContext dbContext,
        IMessageBus bus,
        ILogger<StartCrawlHandler> logger
    )
    {
        // TODO: Move to repository

        // Create parent page
        var targetId = Guid.NewGuid();
        dbContext.Add(new CrawlTarget
        {
            Id = targetId,
            BaseUrl = cmd.BaseUrl.AbsoluteUri,
        });

        await bus.PublishAsync(new CrawlPageCommand(
            targetId,
            cmd.BaseUrl,
            cmd.DepthRemaining
        ));
    }
}
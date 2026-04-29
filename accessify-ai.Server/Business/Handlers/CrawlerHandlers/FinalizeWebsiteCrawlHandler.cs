using accessify_ai.Server.Domain.Commands.CrawlerCommands;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Domain.Events;
using accessify_ai.Server.Infrastructure.Data.Interfaces;
using Wolverine;
using Wolverine.Attributes;

namespace accessify_ai.Server.Business.Handlers
{
    public class FinalizeWebsiteCrawlHandler
    {
        [Transactional]
        public async Task HandleAsync
        (
            FinalizeWebsiteCrawlCommand cmd,
            IWebsiteRepository websiteRepository,
            ILogger<FinalizeWebsiteCrawlHandler> logger,
            CancellationToken ct
        )
        {
            var website = await websiteRepository.GetWebsiteById(cmd.WebsiteId, ct);

            if (website != null)
            {
                website.isCrawlRunning = false;
                await websiteRepository.UpdateWebsiteAsync(website, ct);
                logger.LogInformation("Finalized crawl for website ID {WebsiteId}", cmd.WebsiteId);
            }
            else
            {
                logger.LogWarning("Website not found for finalizing crawl: {WebsiteId}", cmd.WebsiteId);
            }
        }
    }
}
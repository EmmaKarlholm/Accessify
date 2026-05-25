using accessify_ai.Server.Domain.Commands.CrawlerCommands;
using accessify_ai.Server.Infrastructure.Data.Interfaces;
using Microsoft.Extensions.Caching.Hybrid;
using Wolverine.Attributes;

namespace accessify_ai.Server.Business.Handlers
{
    public class FinalizeScanJobHandler
    {
        [Transactional]
        public async Task HandleAsync
        (
            FinalizeScanJobCommand cmd,
            IWebsiteRepository websiteRepository,
            IScanRepository scanRepository,
            HybridCache cache,
            ILogger<FinalizeScanJobHandler> logger,
            CancellationToken ct
        )
        {
            var website = await websiteRepository.GetWebsiteById(cmd.WebsiteId, ct);

            if (website != null)
            {
                website.IsScanInProgress = false;
                await websiteRepository.UpdateWebsiteAsync(website, ct);
                logger.LogInformation("Finalized scan job for website ID {WebsiteId}", cmd.WebsiteId);
            }
            else
            {
                logger.LogWarning("Website not found for finalizing scan job: {WebsiteId}", cmd.WebsiteId);
            }

            await scanRepository.MarkScanAsCompleted(cmd.ScanId, ct);

            await cache.RemoveByTagAsync($"user-{cmd.UserId}-websites-tag", ct);
        }
    }
}
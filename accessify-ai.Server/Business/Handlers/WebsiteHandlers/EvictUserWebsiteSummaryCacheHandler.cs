using accessify_ai.Server.Domain.Commands.WebsiteCommands;
using Microsoft.Extensions.Caching.Hybrid;

namespace accessify_ai.Server.Business.Handlers
{
    public class EvictUserWebsiteSummaryCacheHandler
    {
        public async Task HandleAsync
        (
            EvictUserWebsiteSummaryCacheCommand cmd,
            HybridCache cache,
            CancellationToken ct
        )
        {
            await cache.RemoveByTagAsync($"user-{cmd.UserId}-websites-tag", ct);
        }
    }
}
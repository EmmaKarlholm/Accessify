using accessify_ai.Server.Domain.Commands.ScannerCommands;
using accessify_ai.Server.Domain.Commands.WebsiteCommands;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Infrastructure.Data.Interfaces;
using Wolverine;

namespace accessify_ai.Server.Business.Handlers
{
    public class AddSubPageHandler
    {
        public async Task HandleAsync
        (
            AddSubPageCommand cmd,
            IWebsiteRepository websiteRepository,
            CancellationToken ct,
            IMessageBus bus
        )
        {
            // Add subpage to database
            await websiteRepository.AddSubPageToWebsite(new SubPage
            {
                WebsiteId = cmd.CrawlTargetId,
                BaseUrl = cmd.CrawlTargetUrl.AbsolutePath,
                Depth = cmd.DepthRemaining
            }, ct);

            // Send message to trigger scan of subpage
            var message = new ScanWebsiteCommand(
                cmd.CrawlTargetId,
                cmd.CrawlTargetUrl.AbsolutePath
                );

            await bus.SendAsync(message);
        }
    }
}
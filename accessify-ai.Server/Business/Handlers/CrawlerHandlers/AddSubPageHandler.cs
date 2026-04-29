using accessify_ai.Server.Domain.Commands.CrawlerCommands;
using accessify_ai.Server.Domain.Commands.ScannerCommands;
using accessify_ai.Server.Domain.Commands.WebsiteCommands;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Domain.Events;
using accessify_ai.Server.Infrastructure.Data.Interfaces;
using Wolverine;
using Wolverine.Attributes;

namespace accessify_ai.Server.Business.Handlers
{
    public class AddSubPageHandler
    {
        [Transactional]
        public async Task<OutgoingMessages> HandleAsync
        (
            AddSubPageCommand cmd,
            IWebsiteRepository websiteRepository,
            CancellationToken ct,
            IMessageBus bus
        )
        {
            var messages = new OutgoingMessages();
            // Add subpages to database
            var newPages = cmd.CrawlTargetUrl.Select(url => new SubPage
            {
                WebsiteId = cmd.CrawlTargetId,
                BaseUrl = url.AbsolutePath,
                Depth = cmd.DepthRemaining
            }).ToList();
            await websiteRepository.AddSubPagesToWebsite(newPages, ct);

            // Update saga state
            messages.Add(new LinksDiscoveredCommand(
                cmd.CrawlTargetId,
                1,
                cmd.CrawlTargetUrl.Count
            ));

            foreach (var page in newPages)
            {
                messages.Add(new PageDiscoveredEvent(
                    page.Id,
                    new Uri(page.BaseUrl)
                ));
            }

            return messages;
        }
    }
}
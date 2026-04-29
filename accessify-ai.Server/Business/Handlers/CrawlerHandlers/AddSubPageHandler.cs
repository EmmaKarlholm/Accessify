using accessify_ai.Server.Domain.Commands.CrawlerCommands;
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
            ILogger<AddSubPageHandler> logger,
            CancellationToken ct
        )
        {
            var messages = new OutgoingMessages();
            // Add subpages to database
            var newPages = new List<SubPage>();

            if (cmd.CrawlTargetUrl.Any())
            {
                newPages = [.. cmd.CrawlTargetUrl.Select(url => new SubPage
                {
                    WebsiteId = cmd.WebsiteId,
                    BaseUrl = url.AbsolutePath,
                    Depth = cmd.DepthRemaining
                })];
                await websiteRepository.AddSubPagesToWebsite(newPages, ct);
            }

            // Update saga state
            messages.Add(new LinksDiscoveredCommand(
                cmd.JobId,
                cmd.WebsiteId,
                1,
                cmd.CrawlTargetUrl.Count
            ));

            logger.LogInformation("Added {NewPagesCount} new pages for website ID {WebsiteId} from URL {BaseUrl}", newPages.Count, cmd.WebsiteId, cmd.CrawlTargetUrl);

            foreach (var page in newPages)
            {
                logger.LogInformation("Discovered new page with ID {PageId} for website ID {WebsiteId}: {BaseUrl}", page.Id, cmd.WebsiteId, page.BaseUrl);
                messages.Add(new PageDiscoveredEvent(
                    page.Id,
                    new Uri(page.BaseUrl)
                ));
            }

            return messages;
        }
    }
}
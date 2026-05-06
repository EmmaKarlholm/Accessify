using accessify_ai.Server.Domain.Commands.CrawlerCommands;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Infrastructure.Data.Interfaces;
using accessify_ai.Server.Domain.Events;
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

            if (cmd.CrawlTargetUrl.Count != 0)
            {
                newPages = [.. cmd.CrawlTargetUrl.Select(url => new SubPage
                {
                    WebsiteId = cmd.WebsiteId,
                    BaseUrl = url.AbsoluteUri,
                    Depth = cmd.DepthRemaining
                })];
                await websiteRepository.AddSubPagesToWebsite(newPages, ct);
            }

            // Update saga state
            messages.Add(new LinksDiscoveredCommand(
                cmd.JobId,
                cmd.WebsiteId,
                cmd.UserId,
                1,
                cmd.CrawlTargetUrl.Count
            ));

            messages.Add(new ScanProgressCommand(
                cmd.JobId,
                cmd.WebsiteId,
                cmd.UserId,
                0,
                newPages.Count
            ));

            logger.LogInformation("Added {NewPagesCount} new pages for website ID {WebsiteId} from URL {BaseUrl}", newPages.Count, cmd.WebsiteId, cmd.CrawlTargetUrl);

            foreach (var page in newPages)
            {
                logger.LogInformation("Discovered new page with ID {PageId} for website ID {WebsiteId}: {BaseUrl}", page.Id, cmd.WebsiteId, page.BaseUrl);
                // Publish event for each discovered page to update UI and trigger scanning of the new page
                messages.Add(new PageDiscoveredEvent(
                    cmd.JobId,
                    cmd.ScanId,
                    cmd.PolishedScanResultId,
                    cmd.UserId,
                    page.BaseUrl
                ));
            }

            return messages;
        }
    }
}
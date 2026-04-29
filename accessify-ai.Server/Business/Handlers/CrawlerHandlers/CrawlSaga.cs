using System.ComponentModel.DataAnnotations;
using accessify_ai.Crawler.Domain.Commands.CrawlerCommands;
using accessify_ai.Server.Domain.Commands.CrawlerCommands;
using accessify_ai.Server.Infrastructure.Data.Interfaces;
using Wolverine;

namespace accessify_ai.Server.Business.Handlers
{
    public class CrawlSaga : Saga
    {
        public Guid Id { get; set; }
        public required string RootUrl { get; set; }
        [ConcurrencyCheck]
        public int PendingTasks { get; set; }
        [ConcurrencyCheck]
        public int PagesFinished { get; set; }
        [ConcurrencyCheck]
        public int LinksDiscovered { get; set; }
        public static (CrawlSaga, StartCrawlCommand) Start(StartCrawlSagaCommand cmd)
        {
            var state = new CrawlSaga
            {
                Id = cmd.JobId,
                RootUrl = cmd.BaseUrl.AbsolutePath,
                PendingTasks = 1,
                PagesFinished = 0,
                LinksDiscovered = 0
            };

            var crawlCommand = new StartCrawlCommand(
                cmd.JobId,
                cmd.WebsiteId,
                cmd.BaseUrl,
                cmd.DepthRemaining
            );

            return (state, crawlCommand);
        }

        public async Task<OutgoingMessages> HandleAsync
        (
            LinksDiscoveredCommand cmd,
            ILogger<CrawlSaga> logger
        )
        {
            var messages = new OutgoingMessages();

            PendingTasks += cmd.LinksDiscovered - cmd.PagesFinished;

            // UI
            PagesFinished += cmd.PagesFinished;
            LinksDiscovered += cmd.LinksDiscovered;

            logger.LogInformation("Crawl progress for Job ID {JobId}: Pages Finished: {PagesFinished}, Links Discovered: {LinksDiscovered}, Pending Tasks: {PendingTasks}", Id, PagesFinished, LinksDiscovered, PendingTasks);

            // TODO: Publish event with crawl progress to update UI

            if (PendingTasks == 0)
            {
                logger.LogInformation("Crawl completed for Job ID {JobId}. Total Pages: {PagesFinished}, Total Links: {LinksDiscovered}", Id, PagesFinished, LinksDiscovered);
                // TODO: Publish event that crawl got completed to UI

                messages.Add(new FinalizeWebsiteCrawlCommand(cmd.WebsiteId));
                MarkCompleted();
            }

            return messages;
        }
    }
}
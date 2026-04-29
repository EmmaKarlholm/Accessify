using accessify_ai.Crawler.Domain.Commands.CrawlerCommands;
using accessify_ai.Server.Domain.Commands.CrawlerCommands;
using accessify_ai.Server.Domain.Commands.ScannerCommands;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Infrastructure.Data.Interfaces;
using Wolverine;

namespace accessify_ai.Server.Business.Handlers
{
    public class CrawlSaga : Saga
    {
        public Guid Id { get; set; }
        public string RootUrl { get; set; }
        public int PendingTasks { get; set; }
        public int PagesFinished { get; set; }
        public int LinksDiscovered { get; set; }
        public static (CrawlSaga, StartCrawlCommand) Start(StartCrawlSagaCommand cmd)
        {
            var state = new CrawlSaga
            {
                Id = cmd.JobId,
                RootUrl = cmd.BaseUrl.AbsolutePath,
                PendingTasks = 1,
                PagesFinished = 1,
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

        public OutgoingMessages Handle
        (
            LinksDiscoveredCommand cmd
        )
        {
            var messages = new OutgoingMessages();

            PendingTasks += cmd.LinksDiscovered - cmd.PagesFinished;

            // UI
            PagesFinished += cmd.PagesFinished;
            LinksDiscovered += cmd.LinksDiscovered;

            // TODO: Publish event with crawl progress to update UI

            if (PendingTasks == 0)
            {
                // TODO: Publish event that crawl got completed to UI
                // TODO: Mark crawl as completed in database
                MarkCompleted();
            }

            return messages;
        }
    }
}
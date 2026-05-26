using accessify_ai.Crawler.Domain.Commands.CrawlerCommands;
using accessify_ai.Server.Domain.Commands.CrawlerCommands;
using accessify_ai.Server.Domain.Events;
using JasperFx;
using Wolverine;

namespace accessify_ai.Server.Business.Handlers
{
    public class CrawlSaga : Saga, IRevisioned
    {
        public Guid Id { get; set; }
        public required string RootUrl { get; set; }
        public int PendingTasks { get; set; }
        public int PagesFinished { get; set; }
        public int LinksDiscovered { get; set; }
        public bool CompletionCheckScheduled { get; set; }

        public static (CrawlSaga, StartCrawlCommand) Start(StartCrawlSagaCommand cmd)
        {
            var state = new CrawlSaga
            {
                Id = cmd.JobId,
                RootUrl = cmd.BaseUrl.AbsoluteUri,
                PendingTasks = 1,
                PagesFinished = 0,
                LinksDiscovered = 1
            };

            var crawlCommand = new StartCrawlCommand(
                cmd.JobId,
                cmd.WebsiteId,
                cmd.UserId,
                cmd.ScanId,
                cmd.PolishedScanResultId,
                cmd.BaseUrl,
                cmd.DepthRemaining
            );

            return (state, crawlCommand);
        }

        public OutgoingMessages Handle
        (
            LinksDiscoveredCommand cmd,
            ILogger<CrawlSaga> logger
        )
        {
            var messages = new OutgoingMessages();

            // UI
            PagesFinished += cmd.PagesFinished;
            LinksDiscovered += cmd.LinksDiscovered;

            PendingTasks = Math.Max(0, LinksDiscovered - PagesFinished);

            logger.LogInformation("Crawl progress for Job ID {JobId}: Pages Finished: {PagesFinished}, Links Discovered: {LinksDiscovered}, Pending Tasks: {PendingTasks}", Id, PagesFinished, LinksDiscovered, PendingTasks);

            double progressPercentage = LinksDiscovered > 0 ? (double)PagesFinished / LinksDiscovered : 0;

            messages.Add(new RealtimeMessage(
                cmd.UserId,
                "crawl-progress",
                Id,
                "Crawl Progress",
                progressPercentage,
                DateTimeOffset.UtcNow
            ));

            // If there are not pending tasks, schedule verification with delay to account of weird ordering of messages
            if (PendingTasks == 0 && !CompletionCheckScheduled)
            {
                logger.LogInformation("Crawl PendingTasks reached 0 for Job ID {JobId}, scheduling completion verification", Id);
                CompletionCheckScheduled = true;
                messages.Add(new VerifyCrawlCompletionCommand(Id, cmd.UserId, cmd.WebsiteId, cmd.ScanId));
            }

            return messages;
        }

        public OutgoingMessages Handle
        (
            VerifyCrawlCompletionCommand cmd,
            ILogger<CrawlSaga> logger
        )
        {
            var messages = new OutgoingMessages();

            // Do not mark it as complete if there are pending tasks
            if (PendingTasks > 0)
            {
                logger.LogInformation("Completion check for Job ID {JobId}: PendingTasks is {PendingTasks}, crawl still in progress", Id, PendingTasks);
                CompletionCheckScheduled = false;
                return messages;
            }

            logger.LogInformation("Crawl completed for Job ID {JobId}. Total Pages: {PagesFinished}, Total Links: {LinksDiscovered}", Id, PagesFinished, LinksDiscovered);

            double progressPercentage = LinksDiscovered > 0 ? (double)PagesFinished / LinksDiscovered : 0;

            messages.Add(new RealtimeMessage(
                cmd.UserId,
                "crawl-finished",
                Id,
                "Crawl Finished",
                progressPercentage,
                DateTimeOffset.UtcNow
            ));

            messages.Add(new CrawlCompletedCommand(Id, cmd.UserId, cmd.WebsiteId, cmd.ScanId));

            MarkCompleted();

            return messages;
        }
    }
}
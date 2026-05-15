using accessify_ai.Crawler.Domain.Commands.CrawlerCommands;
using accessify_ai.Server.Domain.Commands.CrawlerCommands;
using accessify_ai.Server.Domain.Events;
using JasperFx;
using Wolverine;

namespace accessify_ai.Server.Business.Handlers
{
    public class ScannerSaga : Saga, IRevisioned
    {
        public Guid Id { get; set; }
        public required string RootUrl { get; set; }
        public int PendingTasks { get; set; }
        public int PagesFinished { get; set; }
        public int TotalPages { get; set; }
        public static (ScannerSaga, PageDiscoveredEvent, StartCrawlSagaCommand) Start(StartScannerSagaCommand cmd)
        {
            var state = new ScannerSaga
            {
                Id = cmd.JobId,
                RootUrl = cmd.BaseUrl.AbsoluteUri,
                PendingTasks = 1,
                PagesFinished = 0,
                TotalPages = 1
            };

            var scanMainPageEvent = new PageDiscoveredEvent(
                cmd.JobId,
                cmd.ScanId,
                cmd.PolishedScanResultId,
                cmd.UserId,
                cmd.BaseUrl.AbsoluteUri
            );

            // Start crawl for rest of the website, this will trigger the scan for each discovered page
            var crawlSagaCommand = new StartCrawlSagaCommand
            (
                cmd.JobId,
                cmd.WebsiteId,
                cmd.UserId,
                cmd.ScanId,
                cmd.PolishedScanResultId,
                new Uri(cmd.BaseUrl.AbsoluteUri),
                cmd.MaxCrawlDepth
            );

            return (state, scanMainPageEvent, crawlSagaCommand);
        }

        public async Task<OutgoingMessages> HandleAsync
        (
            ScanProgressCommand cmd,
            ILogger<ScannerSaga> logger
        )
        {
            var messages = new OutgoingMessages();

            // UI
            PagesFinished += cmd.PagesFinished;
            TotalPages += cmd.TotalPages;

            PendingTasks = Math.Max(0, TotalPages - PagesFinished);

            var progressPercentage = TotalPages > 0 ? (double)PagesFinished / TotalPages : 0;

            logger.LogInformation("Scan progress for Job ID {JobId}: {PagesFinished}/{TotalPages} pages finished, {PendingTasks} pending tasks", Id, PagesFinished, TotalPages, PendingTasks);

            messages.Add(new RealtimeMessage(
                    cmd.UserId,
                    "scan-progress",
                    Id.ToString(),
                    "Scan Progress",
                    progressPercentage,
                    DateTimeOffset.UtcNow
                ));

            if (PendingTasks == 0)
            {
                logger.LogInformation("Scan completed for Job ID {JobId}. Total Pages: {PagesFinished}, Total Links: {LinksDiscovered}", Id, PagesFinished, TotalPages);

                messages.Add(new RealtimeMessage(
                    cmd.UserId,
                    "scan-completed",
                    Id.ToString(),
                    "Scan Completed",
                    1,
                    DateTimeOffset.UtcNow
                ));

                messages.Add(new FinalizeScanJobCommand(cmd.WebsiteId));
                MarkCompleted();
            }

            return messages;
        }
    }
}
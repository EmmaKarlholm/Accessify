using accessify_ai.Crawler.Domain.Commands.CrawlerCommands;
using accessify_ai.Server.Domain.Commands.CrawlerCommands;
using accessify_ai.Server.Domain.Commands.ScannerCommands;
using accessify_ai.Server.Domain.Commands.WebsiteCommands;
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
        public bool CompletionCheckScheduled { get; set; }
        public DateTimeOffset LastProgressAt { get; set; }
        public bool IsCrawlCompleted { get; set; }
        public static (ScannerSaga, PageDiscoveredEvent, StartCrawlSagaCommand) Start(StartScannerSagaCommand cmd)
        {
            var state = new ScannerSaga
            {
                Id = cmd.JobId,
                RootUrl = cmd.BaseUrl.AbsoluteUri,
                PendingTasks = 1,
                PagesFinished = 0,
                TotalPages = 1,
                LastProgressAt = DateTimeOffset.UtcNow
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

            // Track when we last received progress
            LastProgressAt = DateTimeOffset.UtcNow;

            // UI
            PagesFinished += cmd.PagesFinished;
            TotalPages += cmd.TotalPages;

            PendingTasks = Math.Max(0, TotalPages - PagesFinished);

            var progressPercentage = TotalPages > 0 ? (double)PagesFinished / TotalPages : 0;

            logger.LogInformation("Scan progress for Job ID {JobId}: {PagesFinished}/{TotalPages} pages finished, {PendingTasks} pending tasks", Id, PagesFinished, TotalPages, PendingTasks);

            messages.Add(new RealtimeMessage(
                    cmd.UserId,
                    "scan-progress",
                    cmd.ScanId,
                    "Scan Progress",
                    progressPercentage,
                    DateTimeOffset.UtcNow
                ));

            if (PendingTasks == 0 && IsCrawlCompleted)
            {
                logger.LogInformation("Scan completed for Job ID {JobId}. Total Pages: {PagesFinished}, Total Links: {LinksDiscovered}", Id, PagesFinished, TotalPages);

                messages.Add(new RealtimeMessage(
                    cmd.UserId,
                    "scan-completed",
                    cmd.ScanId,
                    "Scan Completed",
                    1,
                    DateTimeOffset.UtcNow
                ));

                messages.Add(new FinalizeScanJobCommand(cmd.WebsiteId, cmd.ScanId, cmd.UserId));
                MarkCompleted();
            }
            else if (!CompletionCheckScheduled)
            {
                // Schedule check in case we stop recieving progress updates
                CompletionCheckScheduled = true;
                messages.Add(new VerifyScanCompletionCommand(Id, cmd.UserId, cmd.WebsiteId, cmd.ScanId));
            }

            return messages;
        }

        public OutgoingMessages Handle
        (
            CrawlCompletedCommand cmd,
            ILogger<ScannerSaga> logger
        )
        {
            var messages = new OutgoingMessages();

            logger.LogInformation("ScannerSaga {JobId} received CrawlCompletedCommand", Id);
            IsCrawlCompleted = true;

            if (PendingTasks == 0)
            {
                logger.LogInformation("Scan completed (Crawl finished and 0 pending) for Job ID {JobId}. Total Pages: {PagesFinished}", Id, PagesFinished);

                messages.Add(new RealtimeMessage(
                    cmd.UserId,
                    "scan-completed",
                    cmd.ScanId,
                    "Scan Completed",
                    1,
                    DateTimeOffset.UtcNow
                ));

                messages.Add(new FinalizeScanJobCommand(cmd.WebsiteId, cmd.ScanId, cmd.UserId));
                MarkCompleted();
            }
            else
            {
                // Force schedule a completion check in case we stop recieving progress updates
                logger.LogInformation(
                    "Crawl completed for Job ID {JobId} but {PendingTasks} scan tasks still pending. Scheduling verification.",
                    Id, PendingTasks);
                CompletionCheckScheduled = true;
                messages.Add(new VerifyScanCompletionCommand(Id, cmd.UserId, cmd.WebsiteId, cmd.ScanId));
            }

            return messages;
        }

        public OutgoingMessages Handle
        (
            VerifyScanCompletionCommand cmd,
            ILogger<ScannerSaga> logger
        )
        {
            var messages = new OutgoingMessages();
            CompletionCheckScheduled = false;

            if (PendingTasks == 0 && IsCrawlCompleted)
            {
                // Already completed normally
                return messages;
            }

            var staleDuration = DateTimeOffset.UtcNow - LastProgressAt;
            // Force completion so we dont wait indefinitely if we suddenly stop receiving progress updates
            if (staleDuration > TimeSpan.FromMinutes(5))
            {
                logger.LogWarning(
                    "Scan saga {JobId} stale for {Duration}. Forcing completion with {PagesFinished}/{TotalPages} pages.",
                    Id, staleDuration, PagesFinished, TotalPages);

                messages.Add(new RealtimeMessage(
                    cmd.UserId,
                    "scan-completed",
                    cmd.ScanId,
                    "Scan Completed",
                    1,
                    DateTimeOffset.UtcNow
                ));

                messages.Add(new FinalizeScanJobCommand(cmd.WebsiteId, cmd.ScanId, cmd.UserId));
                MarkCompleted();
            }
            else
            {
                logger.LogInformation(
                    "Scan completion check for Job ID {JobId}: {PendingTasks} pending, last progress {Ago}s ago. Re-scheduling check.",
                    Id, PendingTasks, staleDuration.TotalSeconds);

                // Schedule another check
                CompletionCheckScheduled = true;
                messages.Add(new VerifyScanCompletionCommand(Id, cmd.UserId, cmd.WebsiteId, cmd.ScanId));
            }

            return messages;
        }
    }
}

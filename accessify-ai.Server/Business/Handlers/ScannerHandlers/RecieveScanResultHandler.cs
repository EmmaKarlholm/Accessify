using accessify_ai.AccessibilityEngine.Domain.Commands.ScannerCommands;
using accessify_ai.Server.Domain.Commands.CrawlerCommands;
using accessify_ai.Server.Infrastructure.Data.Interfaces;
using Wolverine;
using Wolverine.Attributes;

namespace accessify_ai.Server.Business.Handlers.ScannerHandlers
{
    [Transactional]
    public class RecieveScanResultHandler
    {
        public static async Task<OutgoingMessages> HandleAsync(ProcessScanCommand cmd, IScanRepository _scanRepository, ILogger<RecieveScanResultHandler> logger, CancellationToken ct)
        {
            var messages = new OutgoingMessages();

            // Group scan results, assuming that they can be a bit different in jobid or such
            var groupedResults = cmd.ScanResults.GroupBy(sr => new { sr.JobId, sr.ScanId, sr.PolishedScanResultId });

            foreach (var group in groupedResults)
            {
                var polishedScanId = group.Key.PolishedScanResultId;

                var scan = await _scanRepository.GetScanById(group.Key.ScanId);
                var userId = scan?.UserWebsite?.UserId ?? string.Empty;

                var polishedScanResult = await _scanRepository.GetScanResultById(polishedScanId)
                    ?? scan?.PolishedScanResult;

                var validResults = group.ToList();

                if (polishedScanResult != null)
                {
                    foreach (var scanResult in validResults)
                    {
                        _scanRepository.InsertAxeResultsIntoScanResult(polishedScanResult, scanResult.AxeResult);
                    }
                }
                else
                {
                    logger.LogWarning("Polished scan result not found for JobId {JobId}, ScanId {ScanId}, PolishedScanResultId {PolishedScanResultId}. Skipping result insert.", group.Key.JobId, group.Key.ScanId, polishedScanId);
                }

                if (validResults.Count != 0)
                {
                    var websiteId = polishedScanResult?.WebsiteId ?? scan?.UserWebsite?.WebsiteId ?? Guid.Empty;

                    if (websiteId == Guid.Empty)
                    {
                        logger.LogWarning("WebsiteId not found for JobId {JobId}, ScanId {ScanId}. Progress update skipped.", group.Key.JobId, group.Key.ScanId);
                        continue;
                    }

                    // Update progress for each batch of results, this will help to give a more accurate progress update to the user
                    messages.Add(new ScanProgressCommand(
                        group.Key.JobId,
                        websiteId,
                        group.Key.ScanId,
                        userId,
                        validResults.Count,
                        0
                    ));
                }
            }

            return messages;
        }
    }
}
using accessify_ai.AccessibilityEngine.Domain.Commands.ScannerCommands;
using accessify_ai.Server.Domain.Commands.CrawlerCommands;
using accessify_ai.Server.Infrastructure.Data.Interfaces;
using Wolverine;
using Wolverine.Attributes;

namespace accessify_ai.Server.Business.Handlers.ScannerHandlers
{
    [Transactional]
    public static class RecieveScanResultHandler
    {
        public static async Task<OutgoingMessages> HandleAsync(ProcessScanCommand cmd, IScanRepository _scanRepository, CancellationToken ct)
        {
            var messages = new OutgoingMessages();

            // Group scan results, assuming that they can be a bit different in jobid or such
            var groupedResults = cmd.ScanResults.GroupBy(sr => new { sr.JobId, sr.ScanId, sr.PolishedScanResultId });

            foreach (var group in groupedResults)
            {
                var polishedScanId = group.Key.PolishedScanResultId;

                var polishedScanResult = await _scanRepository.GetScanResultById(polishedScanId)
                 ?? throw new Exception($"Polished scan result with ID {polishedScanId} not found.");

                var scan = await _scanRepository.GetScanById(group.Key.ScanId);
                var userId = scan?.UserWebsite?.UserId ?? string.Empty;

                var validResults = group.ToList();

                foreach (var scanResult in validResults)
                {
                    _scanRepository.InsertAxeResultsIntoScanResult(polishedScanResult, scanResult.AxeResult);
                }

                if (validResults.Count != 0)
                {
                    // Update progress for each batch of results, this will help to give a more accurate progress update to the user
                    messages.Add(new ScanProgressCommand(
                        group.Key.JobId,
                        polishedScanResult.WebsiteId,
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
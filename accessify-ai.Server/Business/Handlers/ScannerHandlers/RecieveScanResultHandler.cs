using accessify_ai.Server.Domain.Commands.ScannerCommands;
using accessify_ai.Server.Infrastructure.Data.Interfaces;

namespace accessify_ai.Server.Business.Handlers.ScannerHandlers
{
    public static class RecieveScanResultHandler
    {
        public static async Task HandleAsync(ReceiveScanResultCommand cmd, IScanRepository _scanRepository, CancellationToken ct)
        {
            var scan = await _scanRepository.GetScanById(cmd.ScanId)
                ?? throw new InvalidOperationException($"Scan with ID {cmd.ScanId} not found.");

            var polishedScanResult = scan.PolishedScanResult;
            var currentScannedUrlsCount = polishedScanResult.AxeResults.Count();
            var remainingAllowed = polishedScanResult.ExpectedAmount - currentScannedUrlsCount;

            if (remainingAllowed > 0)
            {
                var resultsToAdd = cmd.AxeResults.Take(remainingAllowed);

                foreach (var axeResult in resultsToAdd)
                {
                    _scanRepository.InsertAxeResultsIntoScanResult(polishedScanResult, axeResult);
                }
            }
        }
    }
}
using accessify_ai.Server.Domain.Commands.ScannerCommands;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Infrastructure.Data.Interfaces;

namespace accessify_ai.Server.Business.Handlers.ScannerHandlers
{
    public static class RecieveScanResultHandler
    {
        public static async Task HandleAsync(ReceiveScanResultCommand cmd, IScanRepository _scanRepository, CancellationToken ct)
        {
            var connectedScan = await _scanRepository.GetScanById(cmd.ScanId)
                ?? throw new InvalidOperationException($"Scan with ID {cmd.ScanId} not found.");

            var connectedScanResult = connectedScan.PolishedScanResult;
            var currentScannedUrlsCount = connectedScanResult.AxeResults.Count();
            var remainingAllowed = connectedScanResult.ExpectedAmount - currentScannedUrlsCount;

            if (remainingAllowed > 0)
            {
                var resultsToAdd = cmd.AxeResults.Take(remainingAllowed);

                foreach (var axeResult in resultsToAdd)
                {
                    _scanRepository.InsertAxeResultsIntoScanResult(connectedScanResult, axeResult);
                }
            }
        }
    }
}
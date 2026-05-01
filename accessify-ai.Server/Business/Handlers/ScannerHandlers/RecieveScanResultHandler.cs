using accessify_ai.Server.Domain.Commands.ScannerCommands;
using accessify_ai.Server.Infrastructure.Data.Interfaces;

namespace accessify_ai.Server.Business.Handlers.ScannerHandlers
{
    public static class RecieveScanResultHandler
    {
        public static async Task HandleAsync(ReceiveScanResultCommand cmd, IScanRepository _scanRepository, CancellationToken ct)
        {
            var polishedScanResult = await _scanRepository.GetScanResultById(cmd.PolishedScanResultId)
                ?? throw new InvalidOperationException($"Polished scan result with ID {cmd.PolishedScanResultId} not found.");

            var currentScannedUrlsCount = polishedScanResult.AxeResults.Count();
            var remainingAllowed = polishedScanResult.ExpectedAmount - currentScannedUrlsCount;

            if (remainingAllowed > 0)
                _scanRepository.InsertAxeResultsIntoScanResult(polishedScanResult, cmd.AxeResult);
        }
    }
}
using accessify_ai.Server.Domain.Commands.ScannerCommands;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Infrastructure.Data.Interfaces;

namespace accessify_ai.Server.Business.Handlers.ScannerHandlers
{
    public static class RecieveScanResultHandler
    {
        public static async Task HandleAsync(ReceiveScanResultCommand cmd, IScanRepository _scanRepository, IWebsiteRepository _websiteRepository, CancellationToken ct)
        {
            var scannedWebsite = await _websiteRepository.GetByUrl(cmd.BaseUrl, ct);
            var connectedScan = await _scanRepository.GetScanById(cmd.ScanId);

            if (scannedWebsite is null)
                throw new InvalidOperationException($"Website with URL {cmd.BaseUrl} not found.");

            if (connectedScan is null)
                throw new InvalidOperationException($"Scan with ID {cmd.ScanId} not found.");

            var polishedScanResult = new PolishedScanResult
            {
                BaseUrl = cmd.BaseUrl,
                AxeResults = cmd.AxeResults,
                Website = scannedWebsite
            };

            await _scanRepository.CreatePolishedScanResult(polishedScanResult, connectedScan);
        }
    }
}
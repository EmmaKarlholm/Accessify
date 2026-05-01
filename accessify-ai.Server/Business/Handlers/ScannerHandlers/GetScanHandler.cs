using accessify_ai.AccessibilityEngine.Domain.DTOs;
using accessify_ai.Server.Domain.Commands.ScannerCommands;
using accessify_ai.Server.Infrastructure.Data.Interfaces;

namespace accessify_ai.Server.Business.Handlers.ScannerHandlers
{
    public class GetScanHandler
    {
        public async Task<ScanResponseDto?> HandleAsync(GetScanCommand cmd, IScanRepository _scanRepository)
        {
            var scan = await _scanRepository.GetScanById(cmd.scanId)
                ?? throw new InvalidOperationException($"Scan with ID {cmd.scanId} not found");

            return new ScanResponseDto
            {
                ScanDateTime = scan.ScanDateTime,
                UserWebsite = scan.UserWebsite,
                PolishedScanResult = scan.PolishedScanResult
            };
        }
    }
}

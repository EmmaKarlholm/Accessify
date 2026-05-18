using accessify_ai.Server.Domain.Commands.ScannerCommands;
using accessify_ai.Server.Domain.DTOs.ScannerDtos;
using accessify_ai.Server.Infrastructure.Data.Interfaces;

namespace accessify_ai.Server.Business.Handlers.ScannerHandlers
{
    public class GetScanIdHandler
    {
        public async Task<ScanIdResponseDto?> HandleAsync(GetScanIdCommand cmd, IScanRepository _scanRepository, CancellationToken ct)
        {
            var scanId = await _scanRepository.GetScanIdByUserWebsiteId(cmd.UserWebsiteId, cmd.UserId, ct);

            if (scanId == null)
            {
                return null;
            }

            bool isCompleted = await _scanRepository.GetScanResultIsCompleted(scanId.Value, ct);

            return new ScanIdResponseDto
            (
                scanId.Value,
                isCompleted
            );
        }
    }
}

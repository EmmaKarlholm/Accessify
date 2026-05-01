using accessify_ai.Server.Domain.DTOs;

namespace accessify_ai.Server.Domain.Commands.ScannerCommands
{
    public record ReceiveScanResultCommand
    (
        Guid ScanId,
        string PolishedScanResultId,
        AxeResultDto AxeResult
    );
}
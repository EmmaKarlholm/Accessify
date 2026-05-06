using accessify_ai.AccessibilityEngine.Domain.DTOs;

namespace accessify_ai.AccessibilityEngine.Domain.Commands.ScannerCommands
{
    public record ProcessScanCommand
    (
        List<ScanResultDto> ScanResults
    );
}
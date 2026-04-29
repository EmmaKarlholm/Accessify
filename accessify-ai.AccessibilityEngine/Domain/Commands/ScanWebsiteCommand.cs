namespace accessify_ai.AccessibilityEngine.Domain.Commands
{
    public record ScanWebsiteCommand
    (
        Guid ScanId,
        string PolishedScanResultId,
        string Url
    );
}
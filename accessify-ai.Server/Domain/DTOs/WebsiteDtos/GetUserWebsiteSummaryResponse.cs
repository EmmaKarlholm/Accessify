namespace accessify_ai.Server.Domain.DTOs.WebsiteDtos
{
    public record GetUserWebsiteSummaryResponse
    (
        string Title,
        string BaseUrl,
        Guid SiteId,
        double AccessibilityScore,
        DateTime LastestScanDateTime,
        bool stillScanning,
        Guid ScanId
    );
}
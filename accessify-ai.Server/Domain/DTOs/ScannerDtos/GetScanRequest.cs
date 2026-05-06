namespace accessify_ai.Server.Domain.DTOs.ScannerDtos
{
    public record GetScanRequest
    (
        Guid[]? ScanIds,
        string[]? WebsiteBaseUrls,
        Guid[]? UserWebsiteIds,
        DateTimeOffset? From,
        DateTimeOffset? To,
        int Limit = 50
    );
}
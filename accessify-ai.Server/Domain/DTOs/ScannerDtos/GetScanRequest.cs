namespace accessify_ai.Server.Domain.DTOs.ScannerDtos
{
    public record GetScanRequest
    (
        Guid[]? ScanIds,
        string[]? WebsiteBaseUrls,
        DateTimeOffset? From,
        DateTimeOffset? To,
        int Limit = 50
    );
}
namespace accessify_ai.Server.Domain.Utilities
{
    public record ScanFilter(
        string UserId,
        Guid[]? ScanIds,
        string[]? WebsiteBaseUrls,
        Guid[]? UserWebsiteIds,
        DateTimeOffset? From,
        DateTimeOffset? To,
        int Limit = 50
    );
}
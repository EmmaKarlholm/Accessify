namespace accessify_ai.Server.Domain.Utilities
{
    public record ScanFilter(
        string UserId,
        Guid[]? ScanIds,
        string[]? WebsiteBaseUrls,
        DateTimeOffset? From,
        DateTimeOffset? To,
        int Limit = 50
    );
}
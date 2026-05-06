namespace accessify_ai.Server.Domain.Commands.ScannerCommands
{
    public record GetMyScanCommand
    (
        string UserId,
        Guid[]? ScanIds,
        string[]? WebsiteBaseUrls,
        DateTimeOffset? From,
        DateTimeOffset? To,
        int Limit = 50
    );
}
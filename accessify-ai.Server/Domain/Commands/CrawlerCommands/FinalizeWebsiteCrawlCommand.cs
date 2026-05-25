namespace accessify_ai.Server.Domain.Commands.CrawlerCommands
{
    public record FinalizeScanJobCommand(
        Guid WebsiteId,
        Guid ScanId,
        string UserId
    );
}
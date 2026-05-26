namespace accessify_ai.Server.Domain.Commands.CrawlerCommands
{
    public record LinksDiscoveredCommand(
        Guid SagaId,
        Guid WebsiteId,
        Guid ScanId,
        string UserId,
        int PagesFinished,
        int LinksDiscovered
    );
}
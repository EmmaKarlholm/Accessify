namespace accessify_ai.Server.Domain.Commands.CrawlerCommands
{
    public record LinksDiscoveredCommand(
        Guid SagaId,
        Guid WebsiteId,
        int PagesFinished,
        int LinksDiscovered
    );
}
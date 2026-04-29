namespace accessify_ai.Server.Domain.Commands.CrawlerCommands
{
    public record LinksDiscoveredCommand(
        Guid SagaId,
        int PagesFinished,
        int LinksDiscovered
    );
}
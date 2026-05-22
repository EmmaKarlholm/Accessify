namespace accessify_ai.Server.Domain.Commands.CrawlerCommands
{
    public record CrawlCompletedCommand(Guid SagaId, string UserId, Guid WebsiteId, Guid ScanId);
}

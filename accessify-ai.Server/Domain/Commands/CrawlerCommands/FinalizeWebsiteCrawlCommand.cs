namespace accessify_ai.Server.Domain.Commands.CrawlerCommands
{
    public record FinalizeWebsiteCrawlCommand(
        Guid WebsiteId
    );
}
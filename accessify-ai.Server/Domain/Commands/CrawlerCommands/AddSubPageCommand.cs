namespace accessify_ai.Server.Domain.Commands.CrawlerCommands
{
    public record AddSubPageCommand(
        Guid JobId,
        Guid CrawlTargetId,
        Guid WebsiteId,
        List<Uri> CrawlTargetUrl,
        int DepthRemaining
    );
}
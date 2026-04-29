namespace accessify_ai.Server.Domain.Commands.CrawlerCommands
{
    public record AddSubPageCommand(
        Guid CrawlTargetId,
        List<Uri> CrawlTargetUrl,
        int DepthRemaining
    );
}
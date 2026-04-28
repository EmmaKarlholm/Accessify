namespace accessify_ai.Crawler.Domain.Commands
{
    public record AddSubPageCommand(
        Guid CrawlTargetId,
        Uri CrawlTargetUrl,
        int DepthRemaining
    );
}
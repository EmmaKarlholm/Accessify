namespace accessify_ai.Crawler.Domain.Commands
{
    public record AddSubPageCommand(
        Guid JobId,
        Guid CrawlTargetId,
        List<Uri> CrawlTargetUrl,
        int DepthRemaining
    );
}
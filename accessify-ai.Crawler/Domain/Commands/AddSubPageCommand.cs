namespace accessify_ai.Crawler.Domain.Commands
{
    public record AddSubPageCommand(
        Guid CrawlTargetId,
        List<Uri> CrawlTargetUrl,
        int DepthRemaining
    );
}
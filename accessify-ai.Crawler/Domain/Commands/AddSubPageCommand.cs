namespace accessify_ai.Crawler.Domain.Commands
{
    public record AddSubPageCommand(
        Guid JobId,
        Guid CrawlTargetId,
        Guid WebsiteId,
        string UserId,
        Guid ScanId,
        Guid PolishedScanResultId,
        List<Uri> CrawlTargetUrl,
        int DepthRemaining
    );
}

namespace accessify_ai.Crawler.Domain.Commands
{
    public record CrawlPageCommand(
        Guid JobId,
        Guid CrawlTargetId,
        Guid WebsiteId,
        string UserId,
        Guid ScanId,
        Guid PolishedScanResultId,
        Uri CrawlTargetUrl,
        int DepthRemaining
    );
}

namespace accessify_ai.Crawler.Domain.Commands
{
    public record StartCrawlCommand(
        Guid JobId,
        Guid WebsiteId,
        string UserId,
        Guid ScanId,
        Guid PolishedScanResultId,
        Uri BaseUrl,
        int DepthRemaining
    );
}
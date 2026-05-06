
namespace accessify_ai.Crawler.Domain.Commands.CrawlerCommands
{
    public record StartCrawlSagaCommand(
        Guid JobId,
        Guid WebsiteId,
        string UserId,
        Guid ScanId,
        Guid PolishedScanResultId,
        Uri BaseUrl,
        int DepthRemaining
    );
}
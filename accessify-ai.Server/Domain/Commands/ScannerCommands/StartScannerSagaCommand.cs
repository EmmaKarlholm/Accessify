
namespace accessify_ai.Crawler.Domain.Commands.CrawlerCommands
{
    public record StartScannerSagaCommand(
        Guid JobId,
        Guid WebsiteId,
        Guid ScanId,
        Guid PolishedScanResultId,
        string UserId,
        Uri BaseUrl,
        int MaxCrawlDepth = 5
    );
}
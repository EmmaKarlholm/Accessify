
namespace accessify_ai.Crawler.Domain.Commands.CrawlerCommands
{
    public record StartCrawlSagaCommand(
        Guid JobId,
        Guid WebsiteId,
        Uri BaseUrl,
        int DepthRemaining
    );
}
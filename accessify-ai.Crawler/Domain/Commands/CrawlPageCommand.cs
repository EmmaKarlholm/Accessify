
namespace accessify_ai.Crawler.Domain.Commands
{
    public record CrawlPageCommand(
        Guid JobId,
        Guid CrawlTargetId,
        Guid WebsiteId,
        Uri CrawlTargetUrl,
        int DepthRemaining
    );
}
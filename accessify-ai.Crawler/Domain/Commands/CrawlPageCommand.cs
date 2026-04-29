
namespace accessify_ai.Crawler.Domain.Commands
{
    public record CrawlPageCommand(
        Guid JobId,
        Guid CrawlTargetId,
        Uri CrawlTargetUrl,
        int DepthRemaining
    );
}
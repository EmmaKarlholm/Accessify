
namespace accessify_ai.Crawler.Domain.Commands
{
    public record CrawlPageCommand(
        Guid CrawlTargetId,
        Uri CrawlTargetUrl,
        int DepthRemaining
    );
}
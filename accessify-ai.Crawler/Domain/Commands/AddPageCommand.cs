
namespace accessify_ai.Crawler.Domain.Commands
{
    public record AddPageCommand(
        Guid CrawlTargetId,
        Uri CrawlTargetUrl,
        int DepthRemaining
    );
}
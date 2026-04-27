
namespace accessify_ai.Crawler.Domain.Commands
{
    public record StartCrawlCommand(
        Guid WebsiteId,
        Uri BaseUrl,
        int DepthRemaining
    );
}
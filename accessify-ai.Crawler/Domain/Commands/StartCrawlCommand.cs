
namespace accessify_ai.Crawler.Domain.Commands
{
    public record StartCrawlCommand(
        Guid JobId,
        Guid WebsiteId,
        Uri BaseUrl,
        int DepthRemaining
    );
}
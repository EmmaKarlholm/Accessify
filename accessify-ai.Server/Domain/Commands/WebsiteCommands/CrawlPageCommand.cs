
namespace accessify_ai.Server.Domain.Commands
{
    public record CrawlPageCommand(
        Guid CrawlTargetId,
        Uri CrawlTargetUrl,
        int DepthRemaining
    );
}
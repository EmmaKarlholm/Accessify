namespace accessify_ai.Server.Domain.Commands.WebsiteCommands
{
    public record AddSubPageCommand(
        Guid CrawlTargetId,
        Uri CrawlTargetUrl,
        int DepthRemaining
    );
}
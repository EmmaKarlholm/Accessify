namespace accessify_ai.Server.Domain.Commands.CrawlerCommands
{
    public record AddSubPageCommand(
        Guid JobId,
        Guid CrawlTargetId,
        Guid WebsiteId,
        string UserId,
        Guid ScanId,
        Guid PolishedScanResultId,
        List<Uri> CrawlTargetUrl,
        int DepthRemaining
    );
}
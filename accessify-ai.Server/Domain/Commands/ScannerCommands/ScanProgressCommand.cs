namespace accessify_ai.Server.Domain.Commands.CrawlerCommands
{
    public record ScanProgressCommand(
        Guid SagaId,
        Guid WebsiteId,
        string UserId,
        int PagesFinished,
        int TotalPages
    );
}
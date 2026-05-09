namespace accessify_ai.Server.Domain.Commands.ScannerCommands
{
    public record GetScanIdCommand
    (
        Guid UserWebsiteId,
        string UserId
    );
}
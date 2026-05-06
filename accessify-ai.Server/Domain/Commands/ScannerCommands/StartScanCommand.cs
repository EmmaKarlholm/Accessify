namespace accessify_ai.Server.Domain.Commands.ScannerCommands
{
    public record StartScanCommand
    (
        string UserId,
        Guid? UserWebsiteId
    );
}
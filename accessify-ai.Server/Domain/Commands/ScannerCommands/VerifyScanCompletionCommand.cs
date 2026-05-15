using Wolverine;

namespace accessify_ai.Server.Domain.Commands.ScannerCommands
{
    public record VerifyScanCompletionCommand(
        Guid SagaId,
        string UserId,
        Guid WebsiteId,
        Guid ScanId
    ) : TimeoutMessage(TimeSpan.FromSeconds(30));
}

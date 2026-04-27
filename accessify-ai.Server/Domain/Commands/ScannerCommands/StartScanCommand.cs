using accessify_ai.Server.Domain.Entities;

namespace accessify_ai.Server.Domain.Commands.ScannerCommands
{
    public record StartScanCommand
    (
        UserWebsite UserWebsite
    );
}
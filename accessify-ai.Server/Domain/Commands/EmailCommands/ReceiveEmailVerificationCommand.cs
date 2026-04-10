using Infrastructure.Data.Helpers;

namespace accessify_ai.Server.Domain.Commands.EmailCommands
{
    public record ReceiveEmailVerificationCommand
    (
        string UserId,
        string Token
    );
}
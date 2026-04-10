using Infrastructure.Data.Helpers;

namespace accessify_ai.Server.Domain.Commands.EmailCommands
{
    public record VerifyEmailCommand
    (
        string UserId,
        string Token
    );
}
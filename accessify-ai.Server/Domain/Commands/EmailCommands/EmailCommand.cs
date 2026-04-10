using Infrastructure.Data.Helpers;

namespace accessify_ai.Server.Domain.Commands.EmailCommands
{
    public record EmailCommand
    (
        string UserId,
        string Token
    );
}
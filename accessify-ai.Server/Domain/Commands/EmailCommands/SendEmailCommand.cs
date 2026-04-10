using Infrastructure.Data.Helpers;

namespace accessify_ai.Server.Domain.Commands.EmailCommands
{
    public record SendEmailCommand
    (
        string UserId,
        string Token
    );
}
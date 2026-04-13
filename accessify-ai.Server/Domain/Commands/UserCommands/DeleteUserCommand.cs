using System.Security.Claims;

namespace accessify_ai.Server.Domain.Commands.UserCommands
{
    public record DeleteUserCommand
    (
        ClaimsPrincipal User,
        string PasswordFirstString,
        string PasswordSecondString
    );
}

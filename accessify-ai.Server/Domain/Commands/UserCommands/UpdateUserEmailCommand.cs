namespace accessify_ai.Server.Domain.Commands.UserCommands
{
    public record UpdateUserEmailCommand
    (
        string UserId,
        string Email
    );
}

namespace accessify_ai.Server.Domain.Commands.UserCommands
{
    public record UpdateUserPasswordCommand
    (
        string UserId,
        string CurrentPassword,
        string NewPassword
    );
}

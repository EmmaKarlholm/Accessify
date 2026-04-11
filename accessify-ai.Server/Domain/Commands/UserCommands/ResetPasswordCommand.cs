namespace accessify_ai.Server.Domain.Commands.UserCommands
{
    public record ResetPasswordCommand
    (
        string UserId,
        string NewPassword,
        string ResetToken
    );
}
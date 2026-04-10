namespace accessify_ai.Server.Domain.Commands.UserCommands
{
    public record ResetPasswordCommand
    (
        string NewPassword,
        string ResetToken
    );
}
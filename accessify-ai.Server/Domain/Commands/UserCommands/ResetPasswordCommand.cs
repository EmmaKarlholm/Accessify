namespace accessify_ai.Server.Domain.Commands.UserCommands
{
    public record ResetPasswordCommand
    (
        string UserId,
        string OldPassword,
        string NewPassword,
        string ResetToken
    );
}
namespace accessify_ai.Server.Domain.Commands.UserCommands
{
    public record ResetPasswordEmailCommand
    (
        string UserId,
        string Token
    );
}
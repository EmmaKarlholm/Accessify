namespace accessify_ai.Server.Domain.Commands.UserCommands
{
    public record UpdateUserUsernameCommand
    (
        string UserId,
        string Username
    );
}

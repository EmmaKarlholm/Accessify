namespace accessify_ai.Server.Domain.Commands.UserCommands
{
    public record LoginUserCommand
    (
        string username,
        string password
    );
}

namespace accessify_ai.Server.Domain.Commands.UserCommands
{
    public record LoginUserCommand
    (
        string email,
        string username,
        string password
    );
}

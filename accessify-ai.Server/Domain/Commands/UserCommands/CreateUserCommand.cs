namespace accessify_ai.Server.Domain.Commands.UserCommands
{
    public record CreateUserCommand
    (
        string username,
        string name,
        string email,
        string password
    );
}
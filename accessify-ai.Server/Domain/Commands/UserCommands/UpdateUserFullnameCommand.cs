namespace accessify_ai.Server.Domain.Commands.UserCommands
{
    public record UpdateUserFullnameCommand
    (
        string UserId,
        string Fullname
    );
}

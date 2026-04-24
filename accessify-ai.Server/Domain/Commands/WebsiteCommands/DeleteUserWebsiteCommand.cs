namespace accessify_ai.Server.Domain.Commands.WebsiteCommands
{
    public record DeleteUserWebsiteCommand
    (
        Guid UserWebsiteId,
        string UserId
    );
}

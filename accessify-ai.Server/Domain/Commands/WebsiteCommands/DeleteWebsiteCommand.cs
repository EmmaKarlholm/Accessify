namespace accessify_ai.Server.Domain.Commands.WebsiteCommands
{
    public record DeleteWebsiteCommand
    (
        Guid WebsiteId,
        string UserId
    );
}

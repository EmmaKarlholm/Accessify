namespace accessify_ai.Server.Domain.Commands.WebsiteCommands
{
    public record UpdateWebsiteTitleCommand
    (
        Guid WebsiteId,
        string UserId,
        string Title
    );
}

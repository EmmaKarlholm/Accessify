namespace accessify_ai.Server.Domain.Commands.WebsiteCommands
{
    public record UpdateUserWebsiteTitleCommand
    (
        Guid UserWebsiteId,
        string UserId,
        string Title
    );
}

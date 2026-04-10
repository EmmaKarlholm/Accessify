namespace accessify_ai.Server.Domain.Commands.WebsiteCommands
{
    public record CreateWebsiteCommand(string Title, string BaseURL, string UserId);
}
namespace accessify_ai.Server.Domain.DTOs.WebsiteDtos
{
    public record CreateWebsiteResponse(string title, string baseUrl, Guid siteId);
}
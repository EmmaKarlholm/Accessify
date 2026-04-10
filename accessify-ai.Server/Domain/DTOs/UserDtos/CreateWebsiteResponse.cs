namespace accessify_ai.Server.Domain.DTOs.UserDtos
{
    public record CreateWebsiteResponse(string title, string baseUrl, Guid siteId);
}
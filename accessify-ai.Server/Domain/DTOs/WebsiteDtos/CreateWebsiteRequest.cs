namespace accessify_ai.Server.Domain.DTOs.WebsiteDtos
{
    public record CreateWebsiteRequest
    (
        string Title,
        string BaseURL
    );
}

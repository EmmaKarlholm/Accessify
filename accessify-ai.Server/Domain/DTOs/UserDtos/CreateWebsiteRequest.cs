namespace accessify_ai.Server.Domain.DTOs.UserDtos
{
    public record CreateWebsiteRequest
    (
        string Title,
        string BaseURL
    );
}

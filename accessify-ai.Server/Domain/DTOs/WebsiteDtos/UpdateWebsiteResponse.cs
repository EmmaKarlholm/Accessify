namespace accessify_ai.Server.Domain.DTOs.WebsiteDtos
{
    public record UpdateWebsiteResponse
    (
        bool Succeeded,
        WebsiteResponse? WebsiteResponse,
        bool IsDuplicate = false
    );
}

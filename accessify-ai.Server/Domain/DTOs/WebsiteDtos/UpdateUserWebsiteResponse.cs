namespace accessify_ai.Server.Domain.DTOs.WebsiteDtos
{
    public record UpdateUserWebsiteResponse
    (
        bool Succeeded,
        UserWebsiteResponse? UserWebsiteResponse,
        bool IsDuplicate = false
    );
}

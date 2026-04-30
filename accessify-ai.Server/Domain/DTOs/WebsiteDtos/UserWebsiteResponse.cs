namespace accessify_ai.Server.Domain.DTOs.WebsiteDtos
{
    public record UserWebsiteResponse
    (
        Guid Id,
        int SequenceId,
        string Title,
        string BaseUrl
    );
}

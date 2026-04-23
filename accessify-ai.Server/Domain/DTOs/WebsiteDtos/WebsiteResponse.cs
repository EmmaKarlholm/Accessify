namespace accessify_ai.Server.Domain.DTOs.WebsiteDtos
{
    public record WebsiteResponse
    (
        Guid Id,
        int SequenceId,
        string Title,
        string BaseUrl
    );
}

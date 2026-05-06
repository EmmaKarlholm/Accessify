namespace accessify_ai.Server.Domain.DTOs.WebsiteDtos
{
    public record SubPageResponse
    (
        Guid Id,
        int SequenceId,
        string BaseUrl
    );
}

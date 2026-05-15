namespace accessify_ai.Server.Domain.DTOs.WebsiteDtos
{
    public record GetWebsitesResponse
    (
        string Title,
        string BaseUrl,
        Guid SiteId,
        SubPageResponse[] SubPages
    );
}
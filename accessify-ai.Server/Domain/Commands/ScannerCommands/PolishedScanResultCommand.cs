namespace accessify_ai.Server.Domain.DTOs
{
    public record PolishedScanResultCommand
    (
        Guid Id,
        string BaseUrl,
        DateTime ScanResultDateTime,
        ICollection<AxeResultDto> AxeResults,
        Guid WebsiteId
    );
}
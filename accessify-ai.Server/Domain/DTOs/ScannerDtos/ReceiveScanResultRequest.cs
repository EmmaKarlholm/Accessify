namespace accessify_ai.Server.Domain.DTOs.ScannerDtos
{
    public record ReceiveScanResultRequest(
        Guid ScanId,
        string BaseUrl,
        List<AxeResultDto> AxeResults
    );
}
namespace accessify_ai.Server.Domain.DTOs.ScannerDtos
{
    public record ReceiveScanResultRequest(
        string BaseUrl,
        List<AxeResultDto> AxeResults
    );
}
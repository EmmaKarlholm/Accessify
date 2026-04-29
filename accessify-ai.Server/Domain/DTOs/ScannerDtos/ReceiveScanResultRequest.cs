namespace accessify_ai.Server.Domain.DTOs.ScannerDtos
{
    public record ReceiveScanResultRequest(
        Guid ScanId,
        string PolishedScanResultId,
        List<AxeResultDto> AxeResults
    );
}
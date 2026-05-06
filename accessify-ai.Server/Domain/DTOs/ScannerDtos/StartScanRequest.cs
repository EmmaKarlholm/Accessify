namespace accessify_ai.Server.Domain.DTOs.ScannerDtos
{
    public record StartScanRequest
    (
        string UserId,
        string BaseUrl
    );
}
namespace accessify_ai.AccessibilityEngine.Domain.DTOs
{
    public record RecieveBatchedScanResultsDto
    {
        public List<ScanResultDto> ScanResults { get; set; } = new();
    }
}
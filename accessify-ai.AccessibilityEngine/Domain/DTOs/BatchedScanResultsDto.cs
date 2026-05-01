namespace accessify_ai.AccessibilityEngine.Domain.DTOs
{
    public record BatchedScanResultsDto
    {
        public List<ScanResultDto> ScanResults { get; set; } = new();
    }
}
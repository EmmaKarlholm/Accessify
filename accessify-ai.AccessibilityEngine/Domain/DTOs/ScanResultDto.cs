namespace accessify_ai.AccessibilityEngine.Domain.DTOs
{
    public record ScanResultDto
    {
        public Guid ScanId { get; set; }
        public string PolishedScanResultId { get; set; } = string.Empty;
        public List<AxeResultDto> AxeResults { get; init; } = new();
    }
}
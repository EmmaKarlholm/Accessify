namespace accessify_ai.AccessibilityEngine.Domain.DTOs
{
    public record ScanResultDto
    {
        public string BaseUrl { get; init; } = string.Empty;
        public List<AxeResultDto> AxeResults { get; init; } = new();
    }
}
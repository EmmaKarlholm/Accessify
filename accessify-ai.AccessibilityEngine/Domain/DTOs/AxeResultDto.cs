namespace accessify_ai.AccessibilityEngine.Domain.DTOs
{
    public record AxeResultDto
    {
        public string Url { get; init; } = string.Empty;
        public List<AxeViolationDto> Violations { get; init; } = new();
        public int Passes { get; init; }
    }
}
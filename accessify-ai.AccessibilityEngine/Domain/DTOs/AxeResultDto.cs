namespace accessify_ai.AccessibilityEngine.Domain.DTOs
{
    public record AxeResultDto
    {
        public string Url { get; init; } = string.Empty;
        public List<AxeViolationDto> Vilations { get; init; } = new();
        public int Passes { get; init; }
    }
}
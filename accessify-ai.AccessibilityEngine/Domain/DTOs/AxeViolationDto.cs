namespace accessify_ai.AccessibilityEngine.Domain.DTOs
{
    public record AxeViolationDto
    {
        public string Id { get; init; } = string.Empty;
        public string Description { get; init; } = string.Empty;
        public string Help { get; set; } = string.Empty;
        public string HelpUrl { get; set; } = string.Empty;
        public string Impact { get; set; } = string.Empty;
        public List<string> Tags { get; set; } = new();
        public List<AxeNodeDto> Nodes { get; init; } = new();
    }
}
namespace accessify_ai.AccessibilityEngine.Domain.Commands
{
    public record ScanWebsiteCommand
    {
        public Guid ScanId { get; set; }
        public string Url { get; set; } = string.Empty;
    }
}
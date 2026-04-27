namespace accessify_ai.AccessibilityEngine.Domain.Commands
{
    public record ScanWebsiteCommand
    {
        public Guid ScanId { get; set; }
        public string BaseUrl { get; set; } = string.Empty;
        public List<string> Urls { get; set; } = new List<string>();
    }
}
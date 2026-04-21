namespace accessify_ai.AccessibilityEngine.Domain.Commands
{
    public record ScanWebsiteCommand
    {
        public Guid WebsiteId { get; set; }
        public List<string> Urls { get; set; } = new List<string>();
    }
}
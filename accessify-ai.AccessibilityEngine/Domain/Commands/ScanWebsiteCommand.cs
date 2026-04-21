namespace accessify_ai.AccessibilityEngine.Domain.Commands
{
    public record ScanWebsiteCommand
    {
        //public Guid JobId { get; set; }
        //public Guid WebsiteId { get; set; }
        //public string BaseUrl { get; set; } = string.Empty;
        public List<string> Urls { get; set; } = new List<string>();
    }
}
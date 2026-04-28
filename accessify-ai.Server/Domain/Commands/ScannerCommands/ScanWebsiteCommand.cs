namespace accessify_ai.Server.Domain.Commands.ScannerCommands
{
    public record ScanWebsiteCommand
    {
        public Guid ScanId { get; set; }
        public string BaseUrl { get; set; } = string.Empty;
        public string Url { get; set; } = string.Empty;
    }
}
namespace accessify_ai.Server.Domain.Commands.ScannerCommands
{
    public record ScanWebsiteCommand
    {
        public Guid ScanId { get; set; }
        public string Url { get; set; } = string.Empty;
    }
}
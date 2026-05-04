namespace accessify_ai.Server.Domain.Commands.ScannerCommands
{
    public record ScanWebsiteCommand
    (
        Guid ScanId,
        string PolishedScanResultId,
        string Url
    );
}
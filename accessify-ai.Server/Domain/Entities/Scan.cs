namespace accessify_ai.Server.Domain.Entities
{
    public class Scan // TODO: iterate over this, since design has changed
    {
        public Guid Id { get; set; }
        public int SequenceId { get; set; }
        public DateTime ScanDateTime { get; set; } = DateTime.UtcNow;

        public Guid UserWebsiteId { get; set; }
        public UserWebsite UserWebsite { get; set; } = null!;

        public PolishedScanResult PolishedScanResult { get; set; } = null!;
    }
}

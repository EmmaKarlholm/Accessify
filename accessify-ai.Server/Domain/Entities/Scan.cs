namespace accessify_ai.Server.Domain.Entities
{
    public class Scan
    {
        public Guid Id { get; set; }
        public int SequenceId { get; set; }
        public DateTime ScanDateTime { get; set; } = DateTime.UtcNow;
        public bool IsCompleted { get; set; } = false;
        public Guid UserWebsiteId { get; set; }
        public UserWebsite UserWebsite { get; set; } = null!;
        public Guid PolishedScanResultId { get; set; }
        public PolishedScanResult PolishedScanResult { get; set; } = null!;
    }
}

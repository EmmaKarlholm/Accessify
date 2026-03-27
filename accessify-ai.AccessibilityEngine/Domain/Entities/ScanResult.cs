namespace AccessibilityEngine.Domain.Entities
{
    public class ScanResult
    {
        public Guid Id { get; set; }
        public int SequenceId { get; set; }
        public string BaseUrl { get; set; } = string.Empty;
        public string Status { get; set;} = string.Empty;

        public ICollection<Violation> Violations { get; set; } = new List<Violation>();
    }
}
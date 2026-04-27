namespace AccessibilityEngine.Domain.Entities
{
    public class ScanResult
    {
        public Guid Id { get; set; }
        public int SequenceId { get; set; }
        public string BaseUrl { get; set; } = string.Empty;
        public string AxeResultJson { get; set; } = string.Empty;
    }
}
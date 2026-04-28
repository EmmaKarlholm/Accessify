namespace AccessibilityEngine.Domain.Entities
{
    public class ScanResult
    {
        public Guid Id { get; set; }
        public int SequenceId { get; set; }
        public string Url { get; set; } = string.Empty;
        public string AxeResultJson { get; set; } = string.Empty;
    }
}
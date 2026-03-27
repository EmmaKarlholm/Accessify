using AccessibilityEngine.Domain.ValueObjects;

namespace AccessibilityEngine.Domain.Entities
{
    public class Violation
    {
        public Guid Id { get; set; }
        public int SequenceId { get; set; }
        public string Impact { get; set; } = string.Empty;
        public string Tags { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string Help { get; set; } = string.Empty;
        public string HelpUrl { get; set; } = string.Empty;
        public List<AxeNode> Nodes { get; set; } = new(); 

        public Guid ScanResultId { get; set; }
        public ScanResult ScanResult { get; set; } = null!;
    }
}
using AccessibilityEngine.Domain.Enums;
using OpenTelemetry.Trace;

namespace AccessibilityEngine.Domain.Entities
{
    public class ScanResult
    {
        public Guid Id { get; set; }
        public int SequenceId { get; set; }
        public string BaseUrl { get; set; } = string.Empty;
        public Scanstatus Status { get; set;} = Scanstatus.Pending;
        public int PassesCount { get; set; } //Amount of passed tests
        public ICollection<Violation> Violations { get; set; } = new List<Violation>();
    }
}
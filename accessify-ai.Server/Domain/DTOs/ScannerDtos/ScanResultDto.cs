using accessify_ai.Server.Domain.DTOs;

namespace accessify_ai.AccessibilityEngine.Domain.DTOs
{
    public record ScanResultDto
    {
        public Guid JobId { get; set; }
        public Guid ScanId { get; set; }
        public Guid PolishedScanResultId { get; set; } = Guid.Empty;
        public AxeResultDto AxeResult { get; set; } = null!;
    }
}
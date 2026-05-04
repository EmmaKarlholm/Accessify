using accessify_ai.Server.Domain.Entities;

namespace accessify_ai.AccessibilityEngine.Domain.DTOs
{
    public record ScanResponseDto
    {
        public DateTime ScanDateTime { get; set; }
        public UserWebsite UserWebsite { get; set; } = null!;
        public PolishedScanResult PolishedScanResult { get; set; } = null!;
    }
}
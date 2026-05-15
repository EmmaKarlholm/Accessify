using accessify_ai.Server.Domain.Entities;

namespace accessify_ai.Server.Domain.DTOs.ScannerDtos
{
    public record ScanResponseDto
    {
        public Guid ScanId { get; set; }
        public DateTime ScanDateTime { get; set; }
        public UserWebsite UserWebsite { get; set; } = null!;
        public PolishedScanResult PolishedScanResult { get; set; } = null!;
    }
}
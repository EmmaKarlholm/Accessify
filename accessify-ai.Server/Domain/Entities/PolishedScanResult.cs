
using accessify_ai.Server.Domain.DTOs;

namespace accessify_ai.Server.Domain.Entities
{
    public class PolishedScanResult
    {
        public string Id { get; set; } = string.Empty;
        public string BaseUrl { get; set; } = string.Empty;
        public DateTime ScanResultDateTime { get; set; } = DateTime.UtcNow;
        public ICollection<AxeResultDto> AxeResults { get; set; } = new List<AxeResultDto>();

        public Guid WebsiteId { get; set; }
        public Website Website { get; set; } = null!;
    }
}
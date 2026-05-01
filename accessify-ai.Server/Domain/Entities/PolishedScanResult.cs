
using accessify_ai.Server.Domain.DTOs;
using Humanizer;

namespace accessify_ai.Server.Domain.Entities
{
    public class PolishedScanResult
    {
        public string Id { get; set; } = Guid.NewGuid().ToString();
        public string BaseUrl { get; set; } = string.Empty;
        public DateTime ScanResultDateTime { get; set; } = DateTime.UtcNow;
        public ICollection<AxeResultDto> AxeResults { get; set; } = new List<AxeResultDto>();
        public int ExpectedAmount { get; set; }
        public Guid WebsiteId { get; set; }
        public Website Website { get; set; } = null!;
    }
}
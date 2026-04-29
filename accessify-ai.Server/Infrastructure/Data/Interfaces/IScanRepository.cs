
using accessify_ai.Server.Domain.Entities;

namespace accessify_ai.Server.Infrastructure.Data.Interfaces
{
    public interface IScanRepository
    {
        public Task CreatePolishedScanResult(PolishedScanResult polishedScanResult, Scan scan);
        public Task InsertPolishedScanResult(PolishedScanResult polishedScanResult, Scan scan);
        public Task CreateScan(Scan scan);
        public Task<Scan?> GetScanById(Guid scanId);
    }
}

using accessify_ai.Server.Domain.DTOs;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Domain.Utilities;

namespace accessify_ai.Server.Infrastructure.Data.Interfaces
{
    public interface IScanRepository
    {
        public Task CreatePolishedScanResult(PolishedScanResult polishedScanResult, Scan scan);
        public void InsertPolishedScanResult(PolishedScanResult polishedScanResult, Scan scan);
        public void InsertAxeResultsIntoScanResult(PolishedScanResult polishedScanResult, AxeResultDto axeResult);
        public Task CreateScan(Scan scan);
        public Task<Scan?> GetScanById(Guid scanId);
        public Task<PolishedScanResult?> GetScanResultById(Guid psrId);
        public Task<PolishedScanResult?> GetLastScanResultForWebsiteAsync(Guid websiteId, CancellationToken ct);
        public Task<bool> UserHasAccessToScanResult(Guid scanId, Guid userId);
        public Task<Scan?> GetScanByUserIdPolishedScanResult(string userId, Guid polishedScanResultId);
        public Task<IEnumerable<Scan>> GetScansAsync(ScanFilter filter, CancellationToken ct);
        public Task<Guid?> GetScanIdByUserWebsiteId(Guid userWebsiteId, string userId, CancellationToken ct);
        Task<Dictionary<Guid, Scan>> GetLatestScansByUserWebsiteIds(IEnumerable<Guid> userWebsiteIds, string userId, CancellationToken ct);
        public Task<bool> GetScanResultIsCompleted(Guid scanId, CancellationToken ct);
        public Task MarkScanAsCompleted(Guid scanId, CancellationToken ct);

    }
}
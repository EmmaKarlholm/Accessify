
using accessify_ai.Server.Domain.DTOs;
using accessify_ai.Server.Domain.Entities;

namespace accessify_ai.Server.Infrastructure.Data.Interfaces
{
    public interface IScanRepository
    {
        public Task CreatePolishedScanResult(PolishedScanResult polishedScanResult, Scan scan);
        public void InsertPolishedScanResult(PolishedScanResult polishedScanResult, Scan scan);
        public void InsertAxeResultsIntoScanResult(PolishedScanResult polishedScanResult, AxeResultDto axeResult);
        public Task CreateScan(Scan scan);
        public Task<Scan?> GetScanById(Guid scanId);
        public Task<PolishedScanResult?> GetScanResultById(string scanId);
    }
}
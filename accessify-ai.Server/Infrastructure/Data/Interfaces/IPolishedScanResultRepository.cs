
using accessify_ai.Server.Domain.Entities;

namespace accessify_ai.Server.Infrastructure.Data.Interfaces
{
    public interface IPolishedScanResultRepository
    {
        public Task CreatePolishedScanResult(PolishedScanResult polishedScanResult);
    }
}
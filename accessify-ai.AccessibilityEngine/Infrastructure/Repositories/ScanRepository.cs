using AccessibilityEngine.Domain.Entities;
using AccessibilityEngine.Infrastructure.Data;
using accessify_ai.AccessibilityEngine.Infrastructure.Interfaces;

namespace accessify_ai.AccessibilityEngine.Infrastructure.Repositories
{
    public class ScanRepository : IScanRepository
    {
        private readonly AccessibilityEngineDbContext _dbContext;
        public ScanRepository(AccessibilityEngineDbContext dbContext)
        {
            _dbContext = dbContext;
        }
        public async Task CreateScanResult(ScanResult scanResult)
        {
            _dbContext.ScanResults.Add(scanResult);
            await _dbContext.SaveChangesAsync();
        }

    }
}
using System.Runtime.CompilerServices;
using AccessibilityEngine.Domain.Entities;
using AccessibilityEngine.Infrastructure.Data;
using accessify_ai.AccessibilityEngine.Infrastructure.Interfaces;
using Deque.AxeCore.Commons;

namespace accessify_ai.AccessibilityEngine.Infrastructure.Repositories
{
    public class ScanRepository : IScanRepository
    {
        private readonly AccessibilityEngineDbContext _dbContext;
        public ScanRepository(AccessibilityEngineDbContext dbContext)
        {
            _dbContext = dbContext;
        }
        public void CreateScanResult(ScanResult scanResult)
        {
            _dbContext.ScanResults.Add(scanResult);
        }

    }
}
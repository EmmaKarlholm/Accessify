using AccessibilityEngine.Domain.Entities;

namespace accessify_ai.AccessibilityEngine.Infrastructure.Interfaces
{
    public interface IScanRepository
    {
        public Task CreateScanResult(ScanResult scanResult);
    }
}
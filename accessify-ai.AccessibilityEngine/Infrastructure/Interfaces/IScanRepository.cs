using AccessibilityEngine.Domain.Entities;
using Deque.AxeCore.Commons;

namespace accessify_ai.AccessibilityEngine.Infrastructure.Interfaces
{
    public interface IScanRepository
    {
        public void CreateScanResult(ScanResult scanResult);
    }
}
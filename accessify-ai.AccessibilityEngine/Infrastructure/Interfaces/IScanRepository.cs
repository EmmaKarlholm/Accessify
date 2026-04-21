using AccessibilityEngine.Domain.Entities;
using Deque.AxeCore.Commons;

namespace accessify_ai.AccessibilityEngine.Infrastructure.Interfaces
{
    public interface IScanRespository
    {
        public void CreateScanResult(ScanResult scanResult);
    }
}
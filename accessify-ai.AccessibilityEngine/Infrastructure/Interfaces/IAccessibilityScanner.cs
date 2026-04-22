using AccessibilityEngine.Domain.Entities;
using Deque.AxeCore.Commons;
namespace accessify_ai.AccessibilityEngine.Infrastructure.Interfaces
{
    public interface IAccessibilityScanner
    {
        public Task<List<AxeResult>> ScanAsync(List<string> urls);
    }
}
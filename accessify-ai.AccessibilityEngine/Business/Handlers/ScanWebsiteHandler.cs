using accessify_ai.AccessibilityEngine.Domain.Commands;
using accessify_ai.AccessibilityEngine.Infrastructure.Interfaces;

namespace accessify_ai.AccessibilityEngine.Business.Handlers
{
    public static class ScanWebsiteHandler
    {
        public static async Task HandleAsync(ScanWebsiteCommand cmd, IAccessibilityScanner scanner, IScanRespository respository, CancellationToken ct)
        {

        }
    }
}
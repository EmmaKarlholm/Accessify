using accessify_ai.AccessibilityEngine.Domain.Commands;
using accessify_ai.AccessibilityEngine.Infrastructure.Interfaces;

namespace accessify_ai.AccessibilityEngine.Business.Handlers
{
    public class ScanWebsiteHandler
    {
        public async Task HandleAsync(ScanWebsiteCommand cmd, CancellationToken ct, IAccessibilityScanner scanner)
        {
            
        }
    }
}
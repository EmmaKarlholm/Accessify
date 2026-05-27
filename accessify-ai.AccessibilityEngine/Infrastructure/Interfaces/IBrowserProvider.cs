using Microsoft.Playwright;
namespace accessify_ai.AccessibilityEngine.Infrastructure.Interfaces
{
    public interface IBrowserProvider
    {
        Task<IBrowser> ConnectAsync(CancellationToken ct = default);
    }
}

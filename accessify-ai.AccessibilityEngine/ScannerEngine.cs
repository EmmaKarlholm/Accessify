using accessify_ai.AccessibilityEngine.Infrastructure.Interfaces;
using Deque.AxeCore.Commons;
using Deque.AxeCore.Playwright;
using Microsoft.Playwright;
namespace accessify_ai.AccessibilityEngine
{
    public class ScannerEngine : IAccessibilityScanner
    {
        private static readonly TimeSpan PerScanBudget = TimeSpan.FromSeconds(45);

        private readonly IBrowserProvider _browserProvider;
        private readonly ILogger<ScannerEngine> _logger;

        public ScannerEngine(IBrowserProvider browserProvider, ILogger<ScannerEngine> logger)
        {
            _browserProvider = browserProvider;
            _logger = logger;
        }

        public async Task<AxeResult> ScanAsync(string url, CancellationToken ct = default)
        {
            using var cts = CancellationTokenSource.CreateLinkedTokenSource(ct);
            cts.CancelAfter(PerScanBudget);
            var scanCt = cts.Token;

            await using var browser = await _browserProvider.ConnectAsync(scanCt);
            await using var context = await browser.NewContextAsync();
            var page = await context.NewPageAsync();

            try
            {
                await page.GotoAsync(url, new PageGotoOptions
                {
                    WaitUntil = WaitUntilState.DOMContentLoaded,
                    Timeout = 30000
                });

                using (scanCt.Register(() =>
                {
                    _logger.LogWarning("Scan budget exceeded for {Url}; tearing down browser", url);
                    _ = browser.CloseAsync();
                }))
                {
                    return await page.RunAxe();
                }
            }
            finally
            {
                try { await page.CloseAsync(); }
                catch
                {
                }
            }
        }
    }
}

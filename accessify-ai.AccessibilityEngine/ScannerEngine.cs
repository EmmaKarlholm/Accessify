using accessify_ai.AccessibilityEngine.Infrastructure.Interfaces;
using Deque.AxeCore.Commons;
using Deque.AxeCore.Playwright;
using Microsoft.Playwright;
namespace accessify_ai.AccessibilityEngine
{
    public class ScannerEngine : IAccessibilityScanner
    {
        /// <summary>
        /// Launches a Playwright Chromium browser, and injects axe-core to scan for WCAG results.
        /// </summary>
        /// <param name="urls">A list of all Urls that should be scanned, root + subpages</param>
        /// <returns>A list of AxeResults</returns>

        private readonly IBrowserProvider _browserProvider;
        public ScannerEngine(IBrowserProvider browserProvider)
        {
            _browserProvider = browserProvider;
        }
        public async Task<AxeResult> ScanAsync(string url)
        {
            var browser = await _browserProvider.GetBrowserAsync();

            await using var context = await browser.NewContextAsync();
            var page = await context.NewPageAsync();

            try
            {
                await page.GotoAsync(url, new PageGotoOptions
                {
                    WaitUntil = WaitUntilState.DOMContentLoaded,
                    Timeout = 30000
                });
                return await page.RunAxe();
            }
            finally
            {
                await page.CloseAsync();
            }
        }
    }
}
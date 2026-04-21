using accessify_ai.AccessibilityEngine.Infrastructure.Interfaces;
using Deque.AxeCore.Commons;
using Deque.AxeCore.Playwright;
using Microsoft.Playwright;
namespace accessify_ai.AccessibilityEngine
{
    public class ScannerEngine : IAccessibilityScanner
    {
        public async Task<List<AxeResult>> ScanAsync(List<string> urls)
        {
            List<AxeResult> axeResults = new();

            using var playwright = await Playwright.CreateAsync();
            await using var browser = await playwright.Chromium.LaunchAsync();

            foreach (var url in urls)
            {
                var page = await browser.NewPageAsync();
                await page.GotoAsync(url);
                AxeResult pageResult = await page.RunAxe();
                axeResults.Add(pageResult);
            }

            return axeResults;
        }
    }
}
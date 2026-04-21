using System.Text.Json;
using AccessibilityEngine.Domain.Entities;
using accessify_ai.AccessibilityEngine.Domain.Commands;
using accessify_ai.AccessibilityEngine.Infrastructure.Interfaces;

namespace accessify_ai.AccessibilityEngine.Business.Handlers
{
    public static class ScanWebsiteHandler
    {
        public static async Task HandleAsync(ScanWebsiteCommand cmd, IAccessibilityScanner scanner, IScanRespository _respository, CancellationToken ct)
        {
            var result = await scanner.ScanAsync(cmd.Urls);

            var scanResult = new ScanResult
            {
                BaseUrl = cmd.BaseUrl,
                AxeResultJson = JsonSerializer.Serialize(result)
            };

            _respository.CreateScanResult(scanResult);
        }
    }
}
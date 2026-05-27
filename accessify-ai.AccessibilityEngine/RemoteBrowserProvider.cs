using accessify_ai.AccessibilityEngine.Infrastructure.Interfaces;
using Microsoft.Playwright;
namespace accessify_ai.AccessibilityEngine
{
    public class RemoteBrowserProvider : IBrowserProvider, IAsyncDisposable
    {
        private IPlaywright? _playwright;
        private readonly SemaphoreSlim _initLock = new(1, 1);
        private readonly string _endpoint;

        public RemoteBrowserProvider(IConfiguration config)
        {
            var endpoint = config["Browserless:Endpoint"]
                ?? throw new ArgumentNullException("Browserless:Endpoint configuration is required");
            var token = config["Browserless:Token"];

            if (string.IsNullOrEmpty(token))
            {
                throw new ArgumentNullException("Browserless:Token configuration is required");
            }

            _endpoint = $"{endpoint.Replace("http", "ws").TrimEnd('/')}/chromium/playwright?token={token}";
        }

        public async Task<IBrowser> ConnectAsync(CancellationToken ct = default)
        {
            if (_playwright == null)
            {
                await _initLock.WaitAsync(ct);
                try
                {
                    _playwright ??= await Playwright.CreateAsync();
                }
                finally
                {
                    _initLock.Release();
                }
            }

            return await _playwright.Chromium.ConnectAsync(_endpoint, new BrowserTypeConnectOptions
            {
                Timeout = 15000
            });
        }

        public ValueTask DisposeAsync()
        {
            _playwright?.Dispose();
            _initLock.Dispose();
            GC.SuppressFinalize(this);
            return ValueTask.CompletedTask;
        }
    }
}

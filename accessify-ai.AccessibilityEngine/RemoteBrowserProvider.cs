using accessify_ai.AccessibilityEngine.Infrastructure.Interfaces;
using Deque.AxeCore.Commons;
using Deque.AxeCore.Playwright;
using Microsoft.Playwright;
namespace accessify_ai.AccessibilityEngine
{
    public class RemoteBrowserProvider : IBrowserProvider, IAsyncDisposable
    {
        private IPlaywright? _playwright;
        private IBrowser? _browser;
        private readonly SemaphoreSlim _lock = new(1, 1);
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
        public async Task<IBrowser> GetBrowserAsync()
        {
            if (_browser != null && _browser.IsConnected)
            {
                return _browser;
            }

            // Create async safe lock with semaphore to ensure that there is only one singled shared connection

            await _lock.WaitAsync();
            try
            {
                if (_browser != null && _browser.IsConnected)
                {
                    return _browser;
                }

                _playwright = await Playwright.CreateAsync();
                _browser = await _playwright.Chromium.ConnectAsync(_endpoint);
                return _browser;
            }
            finally
            {
                _lock.Release();
            }
        }
        public async ValueTask DisposeAsync()
        {
            // Clean up the browser connection when the provider is disposed
            if (_browser != null)
            {
                await _browser.DisposeAsync();
            }

            _playwright?.Dispose();
            _lock.Dispose();
            GC.SuppressFinalize(this);
        }
    }
}
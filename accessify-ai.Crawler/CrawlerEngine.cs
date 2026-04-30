using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using AngleSharp;
using AngleSharp.Io;

namespace accessify_ai.Crawler
{
    public class CrawlerEngine
    {
        private readonly HttpClient _httpClient;
        private readonly ILogger<CrawlerEngine> _logger;
        public CrawlerEngine(HttpClient httpClient, ILogger<CrawlerEngine> logger)
        {
            _httpClient = httpClient;
            _logger = logger;
        }

        public async Task<List<Uri>> ExtractLinksAsync(Uri url)
        {
            try
            {
                // Gets the html code
                var response = await _httpClient.GetAsync(url);

                if (!response.IsSuccessStatusCode)
                {
                    _logger.LogWarning("Failed to fetch {Url}. Status code: {StatusCode}", url.AbsoluteUri, response.StatusCode);
                    return new List<Uri>();
                }

                var content = await response.Content.ReadAsStringAsync();

                // Parse all links
                var context = BrowsingContext.New(Configuration.Default);
                var document = await context
                .OpenAsync(req => req.Content(content)
                .Address(url.AbsoluteUri));

                // Get all link elements. Note that this doesn't take care of any weird javascript redirects
                var links = document
                .QuerySelectorAll("a[href]")
                .Select(element => element.GetAttribute("href"))
                .Where(href => !string.IsNullOrWhiteSpace(href))
                .Select(href =>
                {
                    Uri.TryCreate(url, href, out var absoluteUri);
                    return absoluteUri;
                })
                .Where(uri => uri != null && (uri.Scheme == Uri.UriSchemeHttp || uri.Scheme == Uri.UriSchemeHttps))
                .ToList();

                return links!;
            }
            catch (Exception ex)
            {
                // Return empty list in case of exception
                _logger.LogError("Fatal error when trying to fetch {Url}. Error: {Error}", url.AbsoluteUri, ex);
                return new List<Uri>();
            }
        }
    }
}
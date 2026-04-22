using System.Text;
using System.Text.Json;
using AccessibilityEngine.Domain.Entities;
using accessify_ai.AccessibilityEngine.Domain.Commands;
using accessify_ai.AccessibilityEngine.Domain.DTOs;
using accessify_ai.AccessibilityEngine.Infrastructure.Interfaces;
using Wolverine;

namespace accessify_ai.AccessibilityEngine.Business.Handlers
{
    public static class ScanWebsiteHandler
    {
        public static async Task HandleAsync(IHttpClientFactory httpClientFactory, ScanWebsiteCommand cmd, IAccessibilityScanner scanner, IScanRepository _respository, CancellationToken ct, IMessageBus bus)
        {
            var result = await scanner.ScanAsync(cmd.Urls);

            var scanResult = new ScanResult
            {
                BaseUrl = cmd.BaseUrl,
                AxeResultJson = JsonSerializer.Serialize(result)
            };

            _respository.CreateScanResult(scanResult);

            var allAxeResults = new List<AxeResultDto>();

            foreach (var url in result)
            {
                var nodes = url.Violations
                    .SelectMany(v => v.Nodes)
                        .Select(node => new AxeNodeDto
                        {
                            Html = node.Html
                        });

                var violations = url.Violations
                    .Select(violation => new AxeViolationDto
                    {
                        Id = violation.Id,
                        Description = violation.Description,
                        Help = violation.Help,
                        HelpUrl = violation.HelpUrl,
                        Impact = violation.Impact,
                        Tags = violation.Tags.ToList(),
                        Nodes = nodes.ToList()
                    });

                var passes = url.Passes.Count();

                var axeResult = new AxeResultDto
                {
                    Url = url.Url,
                    Violations = violations.ToList(),
                    Passes = passes
                };

                allAxeResults.Add(axeResult);
            }

            var finalScanResult = new ScanResultDto
            {
                BaseUrl = scanResult.BaseUrl,
                AxeResults = allAxeResults
            };

            var httpClient = httpClientFactory.CreateClient();
            var endpointUrl = ""; // TODO: Add the internal endpoint URL from .server

            var jsonContent = JsonSerializer.Serialize(finalScanResult);
            var content = new StringContent(jsonContent, Encoding.UTF8, "application/json");

            try
            {
                var response = await httpClient.PostAsync(endpointUrl, content, ct);

                if (!response.IsSuccessStatusCode)
                {
                    var errorContent = await response.Content.ReadAsStringAsync();
                    throw new Exception($"Failed to call endpoint: {response.StatusCode} - {errorContent}");
                }

                var responseContent = await response.Content.ReadAsStringAsync();
            }
            catch (HttpRequestException ex)
            {
                Console.WriteLine($"HTTP request failed: {ex.Message}");
                throw;
            }
            catch (TaskCanceledException ex)
            {
                Console.WriteLine($"Request was cancelled: {ex.Message}");
                throw;
            }
            catch (Exception ex)
            {
                Console.WriteLine($"An unexpected error occurred: {ex.Message}");
                throw;
            }
        }
    }
}
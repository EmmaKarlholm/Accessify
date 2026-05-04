using System.ComponentModel.DataAnnotations;
using System.Net.Http.Json;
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
        public static async Task HandleAsync(IHttpClientFactory httpClientFactory, ScanWebsiteCommand[] cmd, IAccessibilityScanner scanner, IScanRepository _respository, CancellationToken ct, IMessageBus bus)
        {
            var scanResults = new List<ScanResultDto>();

            foreach (var subpage in cmd)
            {
                var result = await scanner.ScanAsync(subpage.Url);

                _respository.CreateScanResult
                (
                    new ScanResult
                    {
                        Url = subpage.Url,
                        AxeResultJson = JsonSerializer.Serialize(result)
                    }
                );

                var violations = result.Violations
                    .Select(violation => new AxeViolationDto
                    {
                        Id = violation.Id,
                        Description = violation.Description,
                        Help = violation.Help,
                        HelpUrl = violation.HelpUrl,
                        Impact = violation.Impact,
                        Tags = violation.Tags.ToList(),
                        Nodes = violation.Nodes
                            .Select(node => new AxeNodeDto { Html = node.Html }).ToList()
                    }).ToList();

                var passes = result.Passes.Count();

                scanResults.Add
                (
                    new ScanResultDto
                    {
                        ScanId = subpage.ScanId,
                        PolishedScanResultId = subpage.PolishedScanResultId,
                        AxeResult = new AxeResultDto
                        {
                            Url = result.Url,
                            Violations = violations,
                            Passes = passes
                        }
                    }
                );
            }

            var batchedScanResult = new BatchedScanResultsDto
            {
                ScanResults = scanResults
            };

            var httpClient = httpClientFactory.CreateClient("");
            var endpointUrl = "https://localhost:7500/api/scans/results"; //change in prod from hardcoded uri

            try
            {
                var response = await httpClient.PostAsJsonAsync(endpointUrl, batchedScanResult, ct);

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
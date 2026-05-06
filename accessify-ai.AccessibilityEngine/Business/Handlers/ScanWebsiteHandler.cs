using System.Net.Http.Json;
using System.Text.Json;
using AccessibilityEngine.Domain.Entities;
using accessify_ai.AccessibilityEngine.Domain.DTOs;
using accessify_ai.AccessibilityEngine.Domain.Events;
using accessify_ai.AccessibilityEngine.Infrastructure.Interfaces;
using Wolverine;

namespace accessify_ai.AccessibilityEngine.Business.Handlers
{
    public static class ScanWebsiteHandler
    {
        public static async Task HandleAsync(PageDiscoveredEvent[] cmd, IHttpClientFactory httpClientFactory, IAccessibilityScanner scanner, IScanRepository _respository, CancellationToken ct, IMessageBus bus, ILogger logger)
        {
            var scanResults = new List<ScanResultDto>();

            foreach (var subpage in cmd)
            {
                try
                {
                    var result = await scanner.ScanAsync(subpage.Url);

                    await _respository.CreateScanResult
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
                            JobId = subpage.JobId,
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
                catch (Exception ex)
                {
                    logger.LogWarning("Failed to scan {Url}: {Message}", subpage.Url, ex.Message);

                    // Create an empty result so the server saga can continue its math
                    scanResults.Add
                    (
                        new ScanResultDto
                        {
                            JobId = subpage.JobId,
                            ScanId = subpage.ScanId,
                            PolishedScanResultId = subpage.PolishedScanResultId,
                            AxeResult = new AxeResultDto
                            {
                                Url = subpage.Url,
                                Violations = [],
                                Passes = 0
                            }
                        }
                    );
                }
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
                logger.LogError("HTTP request failed: {Message}", ex.Message);
                throw;
            }
            catch (TaskCanceledException ex)
            {
                logger.LogError("Request was cancelled: {Message}", ex.Message);
                throw;
            }
            catch (Exception ex)
            {
                logger.LogError("An unexpected error occurred: {Message}", ex.Message);
                throw;
            }
        }
    }
}
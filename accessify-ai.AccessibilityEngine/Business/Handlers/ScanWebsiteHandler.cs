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
            var scanResult = await scanner.ScanAsync(cmd.Select(x => x.Url).ToList());

            foreach (var result in scanResult)
            {
                _respository.CreateScanResult
                (
                    new ScanResult
                    {
                        Url = result.Url,
                        AxeResultJson = JsonSerializer.Serialize(result)
                    }
                );
            }

            var allAxeResults = new List<AxeResultDto>();

            foreach (var result in scanResult)
            {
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

                var axeResult = new AxeResultDto
                {
                    Url = result.Url,
                    Violations = violations,
                    Passes = passes
                };

                allAxeResults.Add(axeResult);
            }

            var finalScanResult = new ScanResultDto
            {
                ScanId = cmd[0].ScanId,
                PolishedScanResultId = cmd[0].PolishedScanResultId,
                AxeResults = allAxeResults
            };

            var httpClient = httpClientFactory.CreateClient();
            var endpointUrl = "/api/scans/results"; // TODO: I think that's enough... maybe need baseUrl environment variable?


            try
            {
                var response = await httpClient.PostAsJsonAsync(endpointUrl, finalScanResult, ct);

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
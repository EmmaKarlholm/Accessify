using System.Text.Json;
using AccessibilityEngine.Domain.Entities;
using accessify_ai.AccessibilityEngine.Domain.Commands;
using accessify_ai.AccessibilityEngine.Domain.DTOs;
using accessify_ai.AccessibilityEngine.Infrastructure.Interfaces;

namespace accessify_ai.AccessibilityEngine.Business.Handlers
{
    public static class ScanWebsiteHandler
    {
        public static async Task HandleAsync(ScanWebsiteCommand cmd, IAccessibilityScanner scanner, IScanRepository _respository, CancellationToken ct)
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
                    Vilations = violations.ToList(),
                    Passes = passes
                };

                allAxeResults.Add(axeResult);
            }

            var finalScanResult = new ScanResultDto
            {
                BaseUrl = scanResult.BaseUrl,
                AxeResults = allAxeResults
            };
        }
    }
}
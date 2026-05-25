using accessify_ai.Server.Domain.Commands.WebsiteCommands;
using accessify_ai.Server.Domain.DTOs.WebsiteDtos;
using accessify_ai.Server.Infrastructure.Data.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace accessify_ai.Server.Business.Handlers
{
    public static class GetUserWebsiteSummaryHandler
    {
        public static async Task<List<GetUserWebsiteSummaryResponse>> HandleAsync(GetUserWebsiteSummaryCommand cmd, IWebsiteRepository _websiteRepository, IScanRepository _scanRepository, CancellationToken ct)
        {
            var userWebsites = await _websiteRepository.GetUserWebsites(cmd.UserId);
            var websiteIds = userWebsites.Select(uw => uw.Id).ToList();

            var latestScanByUserWebsiteId = await _scanRepository
                .GetLatestScansByUserWebsiteIds(websiteIds, cmd.UserId, ct);

            var summaryList = userWebsites
                .Where(uw => latestScanByUserWebsiteId.ContainsKey(uw.Id))
                .Select(uw =>
                {
                    var scan = latestScanByUserWebsiteId[uw.Id];
                    var passes = scan.PolishedScanResult.AxeResults.Sum(ar => ar.Passes);
                    var violations = scan.PolishedScanResult.AxeResults
                        .Sum(ar => ar.Violations.Count());
                    var total = passes + violations;
                    var accessibilityScore = total == 0 ? 0 : Math.Round(100.0 * passes / total, 1);

                    return new GetUserWebsiteSummaryResponse(
                        uw.Title,
                        uw.Website.BaseUrl,
                        uw.Id,
                        accessibilityScore,
                        scan.ScanDateTime,
                        !scan.IsCompleted,
                        scan.Id
                    );
                }).ToList();

            return summaryList;
        }
    }
}
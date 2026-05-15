using accessify_ai.Server.Domain.Commands.ScannerCommands;
using accessify_ai.Server.Domain.DTOs.ScannerDtos;
using accessify_ai.Server.Domain.Utilities;
using accessify_ai.Server.Infrastructure.Data.Interfaces;

namespace accessify_ai.Server.Business.Handlers.ScannerHandlers
{
    public class GetMyScanHandler
    {
        public async Task<List<ScanUserResponseDto>> HandleAsync(GetMyScanCommand cmd, IScanRepository _scanRepository, ILogger<GetMyScanHandler> logger, CancellationToken ct)
        {
            var filter = new ScanFilter(
                UserId: cmd.UserId,
                ScanIds: cmd.ScanIds,
                WebsiteBaseUrls: cmd.WebsiteBaseUrls,
                UserWebsiteIds: cmd.UserWebsiteIds,
                From: cmd.From,
                To: cmd.To,
                Limit: cmd.Limit > 0 ? cmd.Limit : 50
            );

            var scans = await _scanRepository.GetScansAsync(filter, ct);

            if (scans == null || !scans.Any())
            {
                logger.LogInformation("No scans found for user {UserId} with the specified filters.", cmd.UserId);
                return [];
            }

            logger.LogInformation("Found {ScanCount} scans for user {UserId}.", scans.Count(), cmd.UserId);
            return [.. scans.Select(scan => new ScanUserResponseDto
            {
                ScanId = scan.Id,
                BaseUrl = scan.UserWebsite.Website.BaseUrl,
                ScanDateTime = scan.ScanDateTime,
                AxeResults = scan.PolishedScanResult.AxeResults
            })];
        }
    }
}

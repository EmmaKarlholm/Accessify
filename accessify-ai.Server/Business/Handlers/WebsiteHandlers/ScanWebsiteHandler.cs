using accessify_ai.Crawler.Domain.Commands.CrawlerCommands;
using accessify_ai.Server.Domain.Commands.ScannerCommands;
using accessify_ai.Server.Domain.DTOs;
using accessify_ai.Server.Domain.DTOs.WebsiteDtos;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Infrastructure.Data.Interfaces;
using Microsoft.Extensions.Caching.Hybrid;
using Wolverine;
using Wolverine.Attributes;

namespace accessify_ai.Server.Business.Handlers.ScannerHandlers
{
    public class ScanWebsiteHandler
    {
        /// <summary>
        /// Handles the start of crawling and scanning of website, if the website was crawled recently it returns the existing scan result.
        /// Otherwise it starts a new crawl and scan and returns null
        /// </summary>
        /// <param name="cmd"></param>
        /// <param name="_scanRepository"></param>
        /// <param name="_websiteRepository"></param>
        /// <param name="bus"></param>
        /// <param name="ct"></param>
        /// <returns></returns>
        /// <exception cref="InvalidOperationException"></exception>
        [Transactional]
        public async Task<(GetWebsitesResponse?, PolishedScanResultCommand?)> HandleAsync(StartScanCommand cmd, IScanRepository _scanRepository, IWebsiteRepository _websiteRepository, IMessageBus bus, HybridCache cache, ILogger<ScanWebsiteHandler> logger, CancellationToken ct)
        {
            // TODO: Future improvement: Move crawl rules and max depth to config file or something
            const int maxCrawlDepth = 5;
            const int crawlRuleMinutes = 1;

            // Get UserWebsite and website
            var userWebsite = await _websiteRepository.GetUserWebsiteByUserIdBaseUrlAsync(cmd.UserId, cmd.UserWebsiteId, ct)
             ?? throw new InvalidOperationException("Website not found for user.");

            var website = userWebsite.Website;

            bool isCooldownActive = website.LastCrawlStart.HasValue &&
            (DateTime.UtcNow - website.LastCrawlStart.Value).TotalMinutes < crawlRuleMinutes;

            // Get last scan result for website, if it exists
            var lastScanResult = await _scanRepository.GetLastScanResultForWebsiteAsync(website.Id, ct);

            // If crawl is not running and cooldown is not active, or if the crawl depth is below the max, we start a new crawl
            // Also check if the website has no scan result, if not we can assume it was never scanned and we should start a new crawl
            if ((!website.IsScanInProgress && !isCooldownActive) || website.CurrentCrawlDepth < maxCrawlDepth || lastScanResult == null)
            {
                website.IsScanInProgress = true;
                website.LastCrawlStart = DateTime.UtcNow;
                website.CurrentCrawlDepth = maxCrawlDepth;

                logger.LogInformation("Starting new crawl for website ID {WebsiteId} at URL {BaseUrl}", website.Id, website.BaseUrl);

                await _websiteRepository.UpdateWebsiteAsync(website, ct);

                // Create new empty polished scan result in the database to be updated with the crawl and scan progress, this is needed to show progress in the UI
                var polishedScanResultId = Guid.NewGuid();
                var polishedScanResult = new PolishedScanResult
                {
                    Id = polishedScanResultId,
                    BaseUrl = website.BaseUrl,
                    Website = website
                };

                var scanId = Guid.NewGuid();

                // Create new empty Scan for user and associate it with the new polished scan result
                var scan = new Scan
                {
                    Id = scanId,
                    UserWebsite = userWebsite,
                    PolishedScanResultId = polishedScanResultId,
                    PolishedScanResult = polishedScanResult
                };
                await _scanRepository.CreateScan(scan);

                await _scanRepository.CreatePolishedScanResult(polishedScanResult, scan);

                // Share id so its easier to correlate messages
                var sharedJobId = Guid.NewGuid();

                // Clear the cache since the website summary will now show a scan in progress
                await cache.RemoveByTagAsync($"user-{cmd.UserId}-websites-tag", ct);

                // Start scan for base url
                var startScannerSagaCommand = new StartScannerSagaCommand(
                    sharedJobId,
                    website.Id,
                    scan.Id,
                    polishedScanResult.Id,
                    cmd.UserId,
                    new Uri(website.BaseUrl),
                    maxCrawlDepth
                );

                await bus.PublishAsync(startScannerSagaCommand);

                // return null to show that we are starting a new crawl and scan
                return (null, null);
            }
            else
            {
                var polishedScanResultDto = new PolishedScanResultCommand(
                    lastScanResult.Id,
                    lastScanResult.BaseUrl,
                    lastScanResult.ScanResultDateTime,
                    lastScanResult.AxeResults,
                    lastScanResult.WebsiteId
                );
                // Check if user has access to the existing scan result, in that case just return the existing scan result without starting a new crawl and scan
                var scanResult = await _scanRepository.GetScanByUserIdPolishedScanResult(cmd.UserId, lastScanResult.Id);
                if (scanResult is not null)
                {
                    _scanRepository.InsertPolishedScanResult(lastScanResult, scanResult);
                    return (new GetWebsitesResponse(
                        userWebsite.Title,
                        website.BaseUrl,
                        website.Id,
                        [.. website.SubPages.Select(sp => new SubPageResponse(
                            sp.Id,
                            sp.SequenceId,
                            sp.BaseUrl
                        ))]
                    ), polishedScanResultDto);
                }

                // Otherwise, we return the existing scan result but also create a new Scan for the user with the existing scan result
                var scan = new Scan
                {
                    Id = Guid.NewGuid(),
                    UserWebsiteId = userWebsite.Id,
                    PolishedScanResult = lastScanResult
                };

                await _scanRepository.CreateScan(scan);

                _scanRepository.InsertPolishedScanResult(lastScanResult, scan);

                await cache.RemoveByTagAsync($"user-{cmd.UserId}-websites-tag", ct);

                // Return last scan and crawl result if crawl is running or cooldown is active
                return (new GetWebsitesResponse(
                    userWebsite.Title,
                    website.BaseUrl,
                    website.Id,
                    [.. website.SubPages.Select(sp => new SubPageResponse(
                        sp.Id,
                        sp.SequenceId,
                        sp.BaseUrl
                    ))]
                ), polishedScanResultDto);

            }
        }
    }
}
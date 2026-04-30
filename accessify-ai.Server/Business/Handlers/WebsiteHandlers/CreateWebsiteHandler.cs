using accessify_ai.Server.Domain.Commands.WebsiteCommands;
using accessify_ai.Server.Domain.DTOs.WebsiteDtos;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Domain.Utilities;
using accessify_ai.Server.Infrastructure.Data.Interfaces;
using accessify_ai.Crawler.Domain.Commands.CrawlerCommands;
using Wolverine.Attributes;

namespace accessify_ai.Server.Business.Handlers
{
    public class CreateWebsiteHandler
    {
        [Transactional]
        public async Task<(CreateWebsiteResult?, StartCrawlSagaCommand?)> HandleAsync
        (
            CreateWebsiteCommand cmd,
            IWebsiteRepository websiteRepository,
            ILogger<CreateWebsiteHandler> logger,
            CancellationToken ct
        )
        {
            // Define max crawl depth and rules for when a new crawl/scan should be made
            // TODO: These should be moved to a config file or something
            const int maxCrawlDepth = 5;
            const int crawlRuleMinutes = 1;

            // Command is validated before this handler, so a false result here is defensive.
            if (!WebsiteUrl.TryNormalize(cmd.BaseURL, out var normalizedBaseUrl))
            {
                return (null, null);
            }

            var errorList = new List<string>();

            var alreadyExists = await websiteRepository.ExistsForUserByBaseUrl(
                cmd.UserId,
                normalizedBaseUrl,
                ct
            );

            if (alreadyExists)
            {
                errorList.Add("Website already exists in your list.");
            }

            int existingWebsites = await websiteRepository.AmountOfUserWebsitesByUserId(cmd.UserId, ct);

            if (existingWebsites >= 50)
            {
                errorList.Add("You can't have more than 50 websites saved.");
            }

            if (errorList.Count > 0)
            {
                return (new CreateWebsiteResult(null, errorList), null);
            }

            // TODO: Optional Improvement, additional check for if website exists via ping?

            // Check if there needs to be a new scan or if website already exist

            bool isNewWebsite = false;

            var website = await websiteRepository.GetWebsiteAsync(cmd.BaseURL, ct);

            if (website is null)
            {
                website = new Website
                {
                    Id = Guid.NewGuid(),
                    CurrentCrawlDepth = 0,
                    BaseUrl = cmd.BaseURL,
                };
                isNewWebsite = true;
            }

            // Check if we should make a new crawl

            StartCrawlSagaCommand? crawlSagaCommand = null;

            bool isCooldownActive = website.LastCrawlStart.HasValue &&
            (DateTime.UtcNow - website.LastCrawlStart.Value).TotalMinutes < crawlRuleMinutes;

            // If crawl is not running and cooldown is not active, or if the crawl depth is below the max, we start a new crawl
            if ((!website.isCrawlRunning && !isCooldownActive) || website.CurrentCrawlDepth < maxCrawlDepth)
            {
                website.isCrawlRunning = true;
                website.LastCrawlStart = DateTime.UtcNow;
                website.CurrentCrawlDepth = maxCrawlDepth;

                logger.LogInformation("Starting new crawl for website ID {WebsiteId} at URL {BaseUrl}", website.Id, website.BaseUrl);

                crawlSagaCommand = new StartCrawlSagaCommand
                (
                    Guid.NewGuid(),
                    website.Id,
                    new Uri(website.BaseUrl),
                    maxCrawlDepth
                );
            }

            // Either add a new website or update exisitng one
            if (isNewWebsite)
            {
                await websiteRepository.AddWebsiteAsync(website, ct);
            }
            else if (crawlSagaCommand is not null)
            {
                await websiteRepository.UpdateWebsiteAsync(website, ct);
            }

            // Either way we add the new website for the user and return the info
            var userWebsite = new UserWebsite
            {
                Title = cmd.Title,
                Website = website,
                UserId = cmd.UserId
            };

            await websiteRepository.AddUserWebsite(userWebsite);
            logger.LogInformation("Created new website for user ID {UserId}: {BaseUrl}", cmd.UserId, userWebsite.Website.BaseUrl);

            var result = new CreateWebsiteResult(
                new CreateWebsiteResponse(
                    userWebsite.Title,
                    userWebsite.Website.BaseUrl,
                    userWebsite.Id
                ),
                errorList
            );
            return (result, crawlSagaCommand);

        }
    }
}
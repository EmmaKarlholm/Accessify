using accessify_ai.Server.Domain.Commands.WebsiteCommands;
using accessify_ai.Server.Domain.DTOs.WebsiteDtos;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Domain.Utilities;
using accessify_ai.Infrastructure.Data;
using accessify_ai.Server.Infrastructure.Data.Interfaces;
using Microsoft.EntityFrameworkCore;
using System.Data;
using Wolverine;
using accessify_ai.Crawler.Domain.Commands;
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
            CancellationToken ct
        )
        {
            // Define max crawl depth and rules for when a new crawl/scan should be made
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

            int existingWebsites = await websiteRepository.AmountOfWebsitesByUserId(cmd.UserId, ct);

            if (existingWebsites >= 50)
            {
                errorList.Add("You can't have more than 50 websites saved.");
            }

            if (errorList.Count > 0)
            {
                return (new CreateWebsiteResult(null, errorList), null);
            }

            // TODO: Additional check for if website exists via ping?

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

            if (!website.isCrawlRunning && !isCooldownActive)
            {
                website.isCrawlRunning = true;
                website.LastCrawlStart = DateTime.UtcNow;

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
using accessify_ai.Server.Domain.Commands.WebsiteCommands;
using accessify_ai.Server.Domain.DTOs.WebsiteDtos;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Domain.Utilities;
using accessify_ai.Infrastructure.Data;
using accessify_ai.Server.Infrastructure.Data.Interfaces;
using Microsoft.EntityFrameworkCore;
using System.Data;

namespace accessify_ai.Server.Business.Handlers
{
    public class CreateWebsiteHandler
    {
        public async Task<CreateWebsiteResult?> HandleAsync
        (
            CreateWebsiteCommand cmd,
            IWebsiteRepository websiteRepository,
            CancellationToken ct,
            ServerDbContext dbContext
        )
        {
            // Define max crawl depth and rules for when a new crawl/scan should be made
            const int maxCrawlDepth = 5;
            const int crawlRuleMinutes = 1;



            // Command is validated before this handler, so a false result here is defensive.
            if (!WebsiteUrl.TryNormalize(cmd.BaseURL, out var normalizedBaseUrl))
            {
                return null!;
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
                return new CreateWebsiteResult(null, errorList);
            }

            // Check if there needs to be a new scan or if website already exist

            var website = await websiteRepository.GetWebsiteAsync(cmd.BaseURL, ct);

            website ??= new Website
            {
                CurrentCrawlDepth = maxCrawlDepth,
                BaseUrl = cmd.BaseURL,
            };

            // TODO: implement check for scans and last scan here
            // Check if scan is also needed
            if (website.CurrentCrawlDepth < maxCrawlDepth)
            {

            }

            // Either way we add the new website for the user and return the info
            var userWebsite = new UserWebsite
            {
                Title = cmd.Title,
                Website = website,
                UserId = cmd.UserId
            };
            await websiteRepository.AddUserWebsite(userWebsite);
            return new CreateWebsiteResult(
                new CreateWebsiteResponse(
                    userWebsite.Title,
                    userWebsite.Website.BaseUrl,
                    userWebsite.Id
                ),
                errorList
            );

        }
    }
}
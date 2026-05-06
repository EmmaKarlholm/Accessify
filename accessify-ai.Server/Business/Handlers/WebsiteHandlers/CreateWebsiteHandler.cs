using accessify_ai.Server.Domain.Commands.WebsiteCommands;
using accessify_ai.Server.Domain.DTOs.WebsiteDtos;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Domain.Utilities;
using accessify_ai.Server.Infrastructure.Data.Interfaces;
using Wolverine.Attributes;
using Wolverine;
using accessify_ai.Server.Domain.Commands.ScannerCommands;

namespace accessify_ai.Server.Business.Handlers
{
    public class CreateWebsiteHandler
    {
        [Transactional]
        public async Task<CreateWebsiteResult?> HandleAsync
        (
            CreateWebsiteCommand cmd,
            IWebsiteRepository websiteRepository,
            ILogger<CreateWebsiteHandler> logger,
            IMessageBus bus,
            CancellationToken ct
        )
        {
            // Define max crawl depth and rules for when a new crawl/scan should be made
            // TODO: These should be moved to a config file or something

            // Command is validated before this handler, so a false result here is defensive.
            if (!WebsiteUrl.TryNormalize(cmd.BaseURL, out var normalizedBaseUrl))
            {
                return null;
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
                return new CreateWebsiteResult(null, errorList);
            }

            // TODO: Optional Improvement, additional check for if website exists via ping?


            // Add new website or get existing

            var website = await websiteRepository.GetWebsiteAsync(cmd.BaseURL, ct);

            if (website is null)
            {
                website = new Website
                {
                    Id = Guid.NewGuid(),
                    CurrentCrawlDepth = 0,
                    BaseUrl = cmd.BaseURL,
                };
                await websiteRepository.AddWebsiteAsync(website, ct);
            }

            // Either way, add the new website for the user and return the info
            var userWebsite = new UserWebsite
            {
                Title = cmd.Title,
                Website = website,
                UserId = cmd.UserId
            };

            await websiteRepository.AddUserWebsite(userWebsite, ct);
            logger.LogInformation("Created new website for user ID {UserId}: {BaseUrl}", cmd.UserId, userWebsite.Website.BaseUrl);

            // Start new crawl/scan or return existing scan result

            await bus.SendAsync(new StartScanCommand
            (
                cmd.UserId,
                website.BaseUrl
            ));

            var result = new CreateWebsiteResult(
                new CreateWebsiteResponse(
                    userWebsite.Title,
                    userWebsite.Website.BaseUrl,
                    userWebsite.Id
                ),
                errorList
            );
            return result;

        }
    }
}
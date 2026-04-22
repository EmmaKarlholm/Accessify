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
            await using var transaction = await dbContext.Database.BeginTransactionAsync
            (
                IsolationLevel.Serializable,
                ct
            );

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

            int existingWebsites = await websiteRepository.AmountOfWebsitesByUserId(cmd.UserId, ct);


            if (existingWebsites >= 50)
            {
                errorList.Add("You can't have more than 50 websites saved.");
            }

            if (errorList.Count > 0)
            {
                return new CreateWebsiteResult(null, errorList);
            }

            var newSite = new Website
            {
                Title = cmd.Title,
                BaseUrl = normalizedBaseUrl,
                UserId = cmd.UserId
            };

            await websiteRepository.CreateWebsite(newSite, ct);
            await transaction.CommitAsync(ct);

            return new CreateWebsiteResult
            (
                new CreateWebsiteResponse
                (
                    newSite.Title, newSite.BaseUrl, newSite.Id
                ),
                errorList
            );
        }
    }
}
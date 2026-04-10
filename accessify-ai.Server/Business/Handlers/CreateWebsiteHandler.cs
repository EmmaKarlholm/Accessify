using accessify_ai.Server.Domain.Commands.WebsiteCommands;
using accessify_ai.Server.Domain.DTOs.WebsiteDtos;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Domain.Utilities;
using accessify_ai.Server.Infrastructure.Data.Interfaces;

namespace accessify_ai.Server.Business.Handlers
{
    public class CreateWebsiteHandler
    {
        public async Task<CreateWebsiteResponse?> HandleAsync(CreateWebsiteCommand cmd, IWebsiteRepository websiteRepository, CancellationToken ct)
        {
            // Command is validated before this handler, so a false result here is defensive.
            if (!WebsiteUrl.TryNormalize(cmd.BaseURL, out var normalizedBaseUrl))
            {
                return null;
            }

            var alreadyExists = await websiteRepository.ExistsForUserByBaseUrl(
                cmd.UserId,
                normalizedBaseUrl,
                ct
            );

            if (alreadyExists)
            {
                return null;
            }

            var newSite = new Website
            {
                Title = cmd.Title,
                BaseUrl = normalizedBaseUrl,
                UserId = cmd.UserId
            };

            await websiteRepository.CreateWebsite(newSite, ct);

            return new CreateWebsiteResponse(newSite.Title, newSite.BaseUrl, newSite.Id);
        }
    }
}
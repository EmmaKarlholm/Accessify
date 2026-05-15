using accessify_ai.Server.Domain.Commands.WebsiteCommands;
using accessify_ai.Server.Domain.DTOs.WebsiteDtos;
using accessify_ai.Server.Infrastructure.Data.Interfaces;

namespace accessify_ai.Server.Domain.Handlers
{
    public static class UpdateUserWebsiteTitleHandler
    {
        public static async Task<UpdateUserWebsiteResponse> HandleAsync
        (
            UpdateUserWebsiteTitleCommand cmd,
            IWebsiteRepository websiteRepository,
            CancellationToken ct
        )
        {
            var existingUserWebsites = await websiteRepository.GetUserWebsites(cmd.UserId);

            if (existingUserWebsites is not null)
            {
                foreach (var userSite in existingUserWebsites)
                {
                    if (string.Equals(userSite.Title, cmd.Title, StringComparison.OrdinalIgnoreCase))
                    {
                        return new UpdateUserWebsiteResponse
                        (
                            Succeeded: false,
                            UserWebsiteResponse: null,
                            IsDuplicate: true
                        );
                    }
                }
            }

            var userWebsite = await websiteRepository.UpdateUserWebsiteTitle(cmd.UserWebsiteId, cmd.UserId, cmd.Title, ct);

            if (userWebsite is null)
            {
                return new UpdateUserWebsiteResponse(false, null);
            }

            var response = new UserWebsiteResponse
            (
                userWebsite.Id,
                userWebsite.SequenceId,
                userWebsite.Title,
                userWebsite.Website.BaseUrl
            );

            return new UpdateUserWebsiteResponse(true, response);
        }
    }
}

using accessify_ai.Server.Domain.Commands.WebsiteCommands;
using accessify_ai.Server.Infrastructure.Data.Interfaces;

namespace accessify_ai.Server.Domain.Handlers
{
    public static class DeleteUserWebsiteHandler
    {
        public static async Task<bool> HandleAsync
        (
            DeleteUserWebsiteCommand cmd,
            IWebsiteRepository websiteRepository,
            CancellationToken ct
        )
        {
            return await websiteRepository.DeleteUserWebsite(cmd.UserWebsiteId, cmd.UserId, ct);
        }
    }
}

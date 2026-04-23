using accessify_ai.Server.Domain.Commands.WebsiteCommands;
using accessify_ai.Server.Infrastructure.Data.Interfaces;

namespace accessify_ai.Server.Domain.Handlers;

public static class DeleteWebsiteHandler
{
    public static async Task<bool> HandleAsync
    (
        DeleteWebsiteCommand cmd,
        IWebsiteRepository websiteRepository,
        CancellationToken ct
    )
    {
        return await websiteRepository.DeleteWebsite(cmd.WebsiteId, cmd.UserId, ct);
    }
}

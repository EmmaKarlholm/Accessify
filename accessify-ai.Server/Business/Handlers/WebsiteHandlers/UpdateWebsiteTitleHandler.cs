using accessify_ai.Server.Domain.Commands.WebsiteCommands;
using accessify_ai.Server.Domain.DTOs.WebsiteDtos;
using accessify_ai.Server.Infrastructure.Data.Interfaces;

namespace accessify_ai.Server.Domain.Handlers;

public static class UpdateWebsiteTitleHandler
{
    public static async Task<UpdateWebsiteResponse> HandleAsync
    (
        UpdateWebsiteTitleCommand cmd,
        IWebsiteRepository websiteRepository,
        CancellationToken ct)
    {
        var website = await websiteRepository.UpdateTitle(cmd.WebsiteId, cmd.UserId, cmd.Title, ct);

        if (website is null)
        {
            return new UpdateWebsiteResponse(false, null);
        }

        var response = new WebsiteResponse
        (
            website.Id,
            website.SequenceId,
            website.Title,
            website.BaseUrl
        );

        return new UpdateWebsiteResponse(true, response);
    }
}

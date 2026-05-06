using accessify_ai.Server.Domain.Commands.WebsiteCommands;
using accessify_ai.Server.Domain.DTOs.WebsiteDtos;
using accessify_ai.Server.Infrastructure.Data.Interfaces;

namespace accessify_ai.Server.Business.Handlers
{
    public static class GetWebsitesHandler
    {
        public static async Task<List<GetWebsitesResponse>> HandleAsync(GetWebsitesCommand cmd, IWebsiteRepository websiteRepository, CancellationToken ct)
        {
            var result = await websiteRepository.GetUserWebsites(cmd.UserId);
            return [.. result.Select(w =>
            new GetWebsitesResponse(
                w.Title,
                w.Website.BaseUrl,
                w.Website.Id,
                [.. w.Website.SubPages
                .Select(sp => new SubPageResponse(
                    sp.Id,
                    sp.SequenceId,
                    sp.BaseUrl
                ))]
            ))];
        }
    }
}
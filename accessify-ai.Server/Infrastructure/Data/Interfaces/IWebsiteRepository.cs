using accessify_ai.Server.Domain.Entities;

namespace accessify_ai.Server.Infrastructure.Data.Interfaces
{
    public interface IWebsiteRepository
    {
        Task<Website> CreateWebsite(Website website, CancellationToken ct = default); // TODO: Semantic change chould be "AddWebsite".
        Task<List<Website>> GetUserWebsites(string userId);
        Task<bool> ExistsForUserByBaseUrl(string userId, string baseUrl, CancellationToken ct = default);
        Task<int> AmountOfWebsitesByUserId(string userId, CancellationToken ct);
    }
}
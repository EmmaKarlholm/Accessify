using accessify_ai.Server.Domain.Entities;

namespace accessify_ai.Server.Infrastructure.Data.Interfaces
{
    public interface IWebsiteRepository
    {
        Task<Website> CreateWebsite(Website website, CancellationToken ct = default); // TODO: Semantic change chould be "AddWebsite".
        Task<Website?> GetByUrl(string baseUrl, CancellationToken ct = default);
        public Task<UserWebsite?> GetUserWebsiteById(Guid userWebsiteId, CancellationToken ct = default);
        Task<bool> ExistsForUserByBaseUrl(string userId, string baseUrl, CancellationToken ct = default);
        Task<int> AmountOfUserWebsitesByUserId(string userId, CancellationToken ct);
        Task<Website?> GetWebsiteAsync(string url, CancellationToken ct);
        Task AddUserWebsite(UserWebsite userWebsite, CancellationToken ct = default);
        Task<List<UserWebsite>> GetUserWebsites(string userId);

        Task AddSubPageToWebsite(SubPage subPage, CancellationToken ct = default);
        Task<UserWebsite?> UpdateUserWebsiteTitle(Guid websiteId, string userId, string title, CancellationToken ct = default);
        Task<bool> DeleteUserWebsite(Guid websiteId, string userId, CancellationToken ct = default);
    }
}
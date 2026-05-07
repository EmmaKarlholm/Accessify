using accessify_ai.Infrastructure.Data;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Infrastructure.Data.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace accessify_ai.Server.Infrastructure.Data.Repositories
{
    public class WebsiteRepository : IWebsiteRepository
    {
        private readonly ServerDbContext _dbContext;

        public WebsiteRepository(ServerDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        public async Task<Website> CreateWebsite(Website userWebsite, CancellationToken ct = default)
        {
            await _dbContext.AddAsync(userWebsite, ct);
            await _dbContext.SaveChangesAsync(ct);

            return userWebsite;
        }

        public async Task<List<UserWebsite>> GetUserWebsites(string userId)
        {
            return await _dbContext.UserWebsites
                .Where(wu => wu.UserId == userId)
                .Include(wu => wu.Website)
                .ThenInclude(w => w.PolishedScanResults)
                .Include(wu => wu.Website)
                .ThenInclude(w => w.SubPages)
                .ToListAsync();
        }

        public Task<bool> ExistsForUserByBaseUrl(string userId, string baseUrl, CancellationToken ct = default)
        {
            return _dbContext.UserWebsites
                .Where(w => w.UserId == userId && w.Website.BaseUrl == baseUrl)
                .AnyAsync(ct);
        }

        public Task<Website?> GetByUrl(string baseUrl, CancellationToken ct = default)
        {
            return _dbContext.Websites
                .Where(w => w.BaseUrl == baseUrl)
                .FirstOrDefaultAsync(ct);
        }

        public async Task<UserWebsite?> GetUserWebsiteById(Guid userWebsiteId, CancellationToken ct = default)
        {
            return await _dbContext.UserWebsites
                .Include(uw => uw.Website)
                    .ThenInclude(w => w.PolishedScanResults)
                .Include(uw => uw.Website)
                    .ThenInclude(w => w.SubPages)
                .FirstOrDefaultAsync(uw => uw.Id == userWebsiteId);
        }

        public async Task<int> AmountOfUserWebsitesByUserId(string userId, CancellationToken ct = default)
        {
            return await _dbContext.UserWebsites.CountAsync(
                w => w.UserId == userId,
                ct
            );
        }

        public Task<Website?> GetWebsiteAsync(string url, CancellationToken ct)
        {
            return _dbContext.Websites.FirstOrDefaultAsync(w => w.BaseUrl == url, ct);
        }

        public async Task AddUserWebsite(UserWebsite userWebsite, CancellationToken ct = default)
        {
            await _dbContext.AddAsync(userWebsite);
        }

        public async Task AddSubPagesToWebsite(List<SubPage> subPages, CancellationToken ct = default)
        {
            await _dbContext.SubPages.AddRangeAsync(subPages, ct);
        }

        public async Task<HashSet<string>> GetExistingSubPageUrls(Guid websiteId, IReadOnlyCollection<string> urls, CancellationToken ct = default)
        {
            if (urls.Count == 0)
            {
                return new HashSet<string>(StringComparer.OrdinalIgnoreCase);
            }

            var existingUrls = await _dbContext.SubPages
                .AsNoTracking()
                .Where(sp => sp.WebsiteId == websiteId && urls.Contains(sp.BaseUrl))
                .Select(sp => sp.BaseUrl)
                .ToListAsync(ct);

            return new HashSet<string>(existingUrls, StringComparer.OrdinalIgnoreCase);
        }

        public async Task AddWebsiteAsync(Website website, CancellationToken ct = default)
        {
            await _dbContext.Websites.AddAsync(website, ct);
        }

        public async Task UpdateWebsiteAsync(Website website, CancellationToken ct = default)
        {
            _dbContext.Websites.Update(website);
        }

        public async Task<Website?> GetWebsiteById(Guid websiteId, CancellationToken ct = default)
        {
            return await _dbContext.Websites.FirstOrDefaultAsync(w => w.Id == websiteId, ct);
        }

        public async Task<UserWebsite?> GetByIdForUser(Guid websiteId, string userId, CancellationToken ct = default)
        {
            return await _dbContext.UserWebsites
                .Include(uw => uw.Website)
                .FirstOrDefaultAsync(w => w.Id == websiteId && w.UserId == userId, ct);
        }

        public async Task<UserWebsite?> UpdateUserWebsiteTitle(Guid websiteId, string userId, string title, CancellationToken ct = default)
        {
            var userWebsite = await GetByIdForUser(websiteId, userId, ct);

            if (userWebsite is null)
            {
                return null;
            }

            userWebsite.Title = title;
            await _dbContext.SaveChangesAsync(ct);

            return userWebsite;
        }

        public async Task<bool> DeleteUserWebsite(Guid userWebsiteId, string userId, CancellationToken ct = default)
        {
            var userWebsite = await GetByIdForUser(userWebsiteId, userId, ct);

            if (userWebsite is null)
            {
                return false;
            }

            _dbContext.UserWebsites.Remove(userWebsite);
            await _dbContext.SaveChangesAsync(ct);

            return true;
        }

        public Task<UserWebsite?> GetUserWebsiteByUserIdBaseUrlAsync(string userId, Guid userWebsiteId, CancellationToken ct = default)
        {
            return _dbContext.UserWebsites
                .Where(uw => uw.UserId == userId && uw.Id == userWebsiteId)
                .Include(uw => uw.Website)
                    .ThenInclude(w => w.PolishedScanResults)
                .Include(uw => uw.Website)
                    .ThenInclude(w => w.SubPages)
                .FirstOrDefaultAsync(ct);
        }
    }
}
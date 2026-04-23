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

        public async Task<Website> CreateWebsite(Website website, CancellationToken ct = default)
        {
            await _dbContext.AddAsync(website, ct);
            await _dbContext.SaveChangesAsync(ct);
            return website;
        }

        public async Task<List<UserWebsite>> GetUserWebsites(string userId)
        {
            return await _dbContext.UserWebsites
                .Where(wu => wu.UserId == userId)
                .Include(wu => wu.Website)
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
                .FirstOrDefaultAsync(uw => uw.Id == userWebsiteId);
        }

        public async Task<int> AmountOfWebsitesByUserId(string userId, CancellationToken ct = default)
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

        public async Task AddSubPageToWebsite(SubPage subPage, CancellationToken ct = default)
        {
            await _dbContext.SubPages.AddAsync(subPage, ct);
        }
        public async Task<Website?> GetByIdForUser(Guid websiteId, string userId, CancellationToken ct = default)
        {
            return await _dbContext.Websites
                .FirstOrDefaultAsync(w => w.Id == websiteId && w.UserId == userId, ct);
        }

        public async Task<Website?> UpdateTitle(Guid websiteId, string userId, string title, CancellationToken ct = default)
        {
            var website = await GetByIdForUser(websiteId, userId, ct);

            if (website is null)
            {
                return null;
            }

            website.Title = title;
            await _dbContext.SaveChangesAsync(ct);

            return website;
        }

        public async Task<bool> DeleteWebsite(Guid websiteId, string userId, CancellationToken ct = default)
        {
            var website = await GetByIdForUser(websiteId, userId, ct);

            if (website is null)
            {
                return false;
            }

            _dbContext.Websites.Remove(website);
            await _dbContext.SaveChangesAsync(ct);

            return true;
        }
    }
}
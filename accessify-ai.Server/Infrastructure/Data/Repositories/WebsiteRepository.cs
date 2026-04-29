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

        public async Task AddSubPagesToWebsite(List<SubPage> subPages, CancellationToken ct = default)
        {
            await _dbContext.SubPages.AddRangeAsync(subPages, ct);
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
    }
}
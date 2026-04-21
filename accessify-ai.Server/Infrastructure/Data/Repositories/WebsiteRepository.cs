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

        public async Task<List<Website>> GetUserWebsites(string userId)
        {
            return await _dbContext.Websites
                .AsNoTracking()
                .Where(w => w.UserId == userId)
                .ToListAsync();
        }

        public Task<bool> ExistsForUserByBaseUrl(string userId, string baseUrl, CancellationToken ct = default)
        {
            return _dbContext.Websites.AnyAsync(
                w => w.UserId == userId && w.BaseUrl == baseUrl,
                ct
            );
        }

        public async Task<int> AmountOfWebsitesByUserId(string userId, CancellationToken ct = default)
        {
            return await _dbContext.Websites.CountAsync(
                w => w.UserId == userId,
                ct
            );
        }
    }
}
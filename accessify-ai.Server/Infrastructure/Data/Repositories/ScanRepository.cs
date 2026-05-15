using accessify_ai.Infrastructure.Data;
using accessify_ai.Server.Domain.DTOs;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Domain.Utilities;
using accessify_ai.Server.Infrastructure.Data.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace accessify_ai.Server.Infrastructure.Data.Repositories
{
    public class ScanRepository : IScanRepository
    {
        private readonly ServerDbContext _dbContext;

        public ScanRepository(ServerDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        public async Task CreatePolishedScanResult(PolishedScanResult polishedScanResult, Scan scan)
        {
            _dbContext.PolishedScanResults.Add(polishedScanResult);
            scan.PolishedScanResult = polishedScanResult;
        }

        public void InsertPolishedScanResult(PolishedScanResult polishedScanResult, Scan scan)
        {
            scan.PolishedScanResult = polishedScanResult;
        }

        public void InsertAxeResultsIntoScanResult(PolishedScanResult polishedScanResult, AxeResultDto axeResult)
        {
            polishedScanResult.AxeResults.Add(axeResult);
        }

        public async Task CreateScan(Scan scan)
        {
            _dbContext.Scans.Add(scan);
        }

        public async Task<Scan?> GetScanById(Guid scanId)
        {
            return await _dbContext.Scans
                .Include(s => s.UserWebsite)
                .Include(s => s.PolishedScanResult)
                    .ThenInclude(psr => psr.AxeResults)
                        .ThenInclude(ar => ar.Violations)
                            .ThenInclude(v => v.Nodes)
                .FirstOrDefaultAsync(s => s.Id == scanId);
        }

        public async Task<PolishedScanResult?> GetScanResultById(Guid psrId)
        {
            return await _dbContext.PolishedScanResults
                .FirstOrDefaultAsync(psr => psr.Id == psrId);
        }

        public Task<PolishedScanResult?> GetLastScanResultForWebsiteAsync(Guid websiteId, CancellationToken ct)
        {
            return _dbContext.PolishedScanResults
            .OrderByDescending(psr => psr.ScanResultDateTime)
                .Include(psr => psr.AxeResults)
                    .ThenInclude(ar => ar.Violations)
                        .ThenInclude(v => v.Nodes)
            .FirstOrDefaultAsync(psr => psr.WebsiteId == websiteId, ct);
        }

        public Task<bool> UserHasAccessToScanResult(Guid scanId, Guid userId)
        {
            return _dbContext.Scans
                .Include(s => s.UserWebsite)
                .ThenInclude(uw => uw.User)
                .AnyAsync(s => s.Id == scanId && s.UserWebsite.User.Id == userId.ToString());
        }

        public Task<Scan?> GetScanByUserIdPolishedScanResult(string userId, Guid polishedScanResultId)
        {
            return _dbContext.Scans
                .Include(s => s.UserWebsite)
                .ThenInclude(uw => uw.User)
                .Include(s => s.PolishedScanResult)
                .FirstOrDefaultAsync(s => s.PolishedScanResult.Id == polishedScanResultId && s.UserWebsite.User.Id == userId);
        }

        public async Task<IEnumerable<Scan>> GetScansAsync(ScanFilter filter, CancellationToken ct)
        {
            var query = _dbContext.Scans
                .Include(s => s.PolishedScanResult)
                .Include(s => s.UserWebsite)
                    .ThenInclude(uw => uw.Website)
                .Where(s => s.UserWebsite.UserId == filter.UserId)
                .AsQueryable();

            if (filter.ScanIds is { Length: > 0 })
            {
                query = query.Where(s => filter.ScanIds.Contains(s.Id));
            }

            if (filter.WebsiteBaseUrls is { Length: > 0 })
            {
                query = query.Where(s => filter.WebsiteBaseUrls.Contains(s.UserWebsite.Website.BaseUrl));
            }

            if (filter.UserWebsiteIds is { Length: > 0 })
            {
                query = query.Where(s => filter.UserWebsiteIds.Contains(s.UserWebsiteId));
            }

            if (filter.From.HasValue)
            {
                query = query.Where(s => s.ScanDateTime >= filter.From.Value);
            }

            if (filter.To.HasValue)
            {
                query = query.Where(s => s.ScanDateTime <= filter.To.Value);
            }

            return await query
            .OrderByDescending(s => s.ScanDateTime)
            .Take(filter.Limit)
            .ToListAsync(ct);
        }

        public Task<Guid?> GetScanIdByUserWebsiteId(Guid userWebsiteId, string userId, CancellationToken ct)
        {
            return _dbContext.Scans
                .Where(s => s.UserWebsiteId == userWebsiteId && s.UserWebsite.UserId == userId)
                .OrderByDescending(s => s.ScanDateTime)
                .Select(s => (Guid?)s.Id)
                .FirstOrDefaultAsync(ct);
        }

        public async Task<Dictionary<Guid, Scan>> GetLatestScansByUserWebsiteIds(
            IEnumerable<Guid> userWebsiteIds, string userId, CancellationToken ct)
        {
            return await _dbContext.Scans
                .Where(s => userWebsiteIds.Contains(s.UserWebsiteId) && s.UserWebsite.UserId == userId)
                .GroupBy(s => s.UserWebsiteId)
                .Select(g => g.OrderByDescending(s => s.ScanDateTime).First())
                .ToDictionaryAsync(s => s.UserWebsiteId, ct);
        }

        public Task<bool> GetScanResultIsCompleted(Guid scanId, CancellationToken ct)
        {
            return _dbContext.Scans
                .Where(s => s.Id == scanId)
                .Select(s => s.IsCompleted)
                .FirstOrDefaultAsync(ct);
        }

        public async Task MarkScanAsCompleted(Guid scanId, CancellationToken ct)
        {
            await _dbContext.Scans
            .Where(s => s.Id == scanId)
            .ExecuteUpdateAsync(s => s.SetProperty(scan => scan.IsCompleted, true), ct);
        }
    }
}

using accessify_ai.Infrastructure.Data;
using Crawler.Domain.Entities;
using Microsoft.EntityFrameworkCore;

public class WebsiteRepository : IWebsiteRepository
{
    CrawlerDbContext _dbContext;
    public WebsiteRepository(CrawlerDbContext dbContext)
    {
        _dbContext = dbContext;
    }
    public void CreateCrawlAsync(CrawlTarget crawlTarget, CancellationToken ct)
    {
        _dbContext.CrawlTargets.AddAsync(crawlTarget);
    }

    public async Task CreateSubPageAsync(SubPage subPage, CancellationToken ct)
    {
        await _dbContext.SubPages.AddAsync(subPage, ct);
    }

    public Task<List<CrawlTarget>> GetAllCrawlTargetsAsync(CancellationToken ct)
    {
        return _dbContext.CrawlTargets.ToListAsync(ct);
    }

    public Task<CrawlTarget?> GetCrawlTargetAsync(Guid crawlTargetId, CancellationToken ct)
    {
        return _dbContext.CrawlTargets.FirstOrDefaultAsync(ct);
    }

    public Task<List<SubPage>> GetSubPagesForCrawlTargetAsync(Guid crawlTargetId, CancellationToken ct)
    {
        return _dbContext.SubPages.Where(s => s.CrawlTargetId == crawlTargetId).ToListAsync(ct);
    }

    public Task<bool> HasSubPageBeenCrawledAsync(Guid crawlTargetId, string url, CancellationToken ct)
    {
        return _dbContext.Set<SubPage>().AnyAsync(s => s.CrawlTargetId == crawlTargetId && s.Url == url);
    }
}

using Crawler.Domain.Entities;

public interface IWebsiteRepository
{
    // CREATE
    public void CreateCrawlAsync(CrawlTarget crawlTarget, CancellationToken ct);
    public void CreateSubPageAsync(SubPage subPage, CancellationToken ct);
    // READ
    public Task<CrawlTarget?> GetCrawlTargetAsync(Guid crawlTargetId, CancellationToken ct);
    public Task<List<CrawlTarget>> GetAllCrawlTargetsAsync(CancellationToken ct);
    public Task<List<SubPage>> GetSubPagesForCrawlTargetAsync(Guid crawlTargetId, CancellationToken ct);
    public Task<bool> HasSubPageBeenCrawledAsync(Guid crawlTargetId, string url, CancellationToken ct);
    // UPDATE

    // DELETE
}
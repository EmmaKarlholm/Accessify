
using Crawler.Domain.Entities;

public interface IWebsiteRepository
{
    #region Create
    public void CreateCrawlAsync(CrawlTarget crawlTarget, CancellationToken ct);
    public void CreateSubPageAsync(SubPage subPage, CancellationToken ct);
    #endregion

    #region Read
    public Task<CrawlTarget?> GetCrawlTargetAsync(Guid crawlTargetId, CancellationToken ct);
    public Task<List<CrawlTarget>> GetAllCrawlTargetsAsync(CancellationToken ct);
    public Task<List<SubPage>> GetSubPagesForCrawlTargetAsync(Guid crawlTargetId, CancellationToken ct);
    public Task<bool> HasSubPageBeenCrawledAsync(Guid crawlTargetId, string url, CancellationToken ct);
    #endregion

    #region Update
    #endregion

    #region Delete
    #endregion
}
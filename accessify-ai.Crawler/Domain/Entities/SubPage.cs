namespace Crawler.Domain.Entities
{
    public class SubPage
    {
        public Guid Id { get; set; }
        public int SequenceId { get; set; }
        public string Url { get; set; } = string.Empty;
        public bool IsCrawled { get; set; }

        public Guid CrawlTargetId { get; set; }
        public CrawlTarget CrawlTarget { get; set; } = null!;
    }
}
namespace Crawler.Domain.Entities
{
    public class CrawlTarget
    {
        public Guid Id { get; set; }
        public int SequenceId { get; set; }
        public Guid WebsiteId { get; set; }
        public string BaseUrl { get; set; } = string.Empty;

        public ICollection<SubPage> DisoveredPages { get; set; } = new List<SubPage>();
    }
}
namespace Crawler.Domain.Entities
{
        public class SubPage
        {
                public Guid Id { get; set; }
                public int SequenceId { get; set; }
                public Guid CrawlTargetId { get; set; }
                public CrawlTarget CrawlTarget { get; set; } = null!;
                public string Url { get; set; } = string.Empty;
        }
}
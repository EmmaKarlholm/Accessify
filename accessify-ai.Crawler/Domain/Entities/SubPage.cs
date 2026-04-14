namespace Crawler.Domain.Entities
{
    public class SubPage
    {
        public Guid Id { get; set; }
        public int SequenceId { get; set; }
        public Guid CrawlTargetId { get; set; }
        public CrawlTarget CrawlTarget { get; set; } = null!;
<<<<<<< HEAD
<<<<<<< HEAD
        public string Url { get; set; } = string.Empty;
=======

        public string Url { get; set; } = string.Empty;
        public bool IsCrawled { get; set; } // just remove this
        public int DiscoveredAtDepth { get; set; } // probs just remove this too
>>>>>>> 42fc92a (I think I made progress, just needs to clean up and N-tier it up)
=======
        public string Url { get; set; } = string.Empty;
>>>>>>> b054f21 (fixed db entities)
    }
}
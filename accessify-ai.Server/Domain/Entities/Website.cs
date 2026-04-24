namespace accessify_ai.Server.Domain.Entities
{
    public class Website
    {
        public Guid Id { get; set; }
        public int SequenceId { get; set; }
        public string BaseUrl { get; set; } = string.Empty;
        public int CurrentCrawlDepth { get; set; }
        public ICollection<SubPage> SubPages { get; set; } = new List<SubPage>();
        public ICollection<UserWebsite> UserWebsites { get; set; } = new List<UserWebsite>();
    }
}

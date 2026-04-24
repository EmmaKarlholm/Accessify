namespace accessify_ai.Server.Domain.Entities
{
    public class SubPage
    {
        public Guid Id { get; set; }
        public int SequenceId { get; set; }
        public string BaseUrl { get; set; } = string.Empty;
        public Guid WebsiteId { get; set; }
        public Website Website { get; set; } = null!;
        public int Depth { get; set; }
    }
}

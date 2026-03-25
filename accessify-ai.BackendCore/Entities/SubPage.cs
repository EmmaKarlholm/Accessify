namespace accessify_ai.BackendCore.Entities
{
    public class SubPage
    {
        public int Id { get; set; }
        public string Url { get; set; } = string.Empty;

        public int WebsiteId { get; set; }
        public Website Website { get; set; } = null!;
    }
}
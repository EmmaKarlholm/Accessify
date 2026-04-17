namespace accessify_ai.Server.Domain.Entities
{
    public class Website
    {
        public Guid Id { get; set; }
        public int SequenceId { get; set; }
        public string Title { get; set; } = string.Empty;
        public string BaseUrl { get; set; } = string.Empty;

        public string UserId { get; set; } = string.Empty; //string because Id in IdentityUser is string by default
        public User User { get; set; } = null!;
        public ICollection<Scan> Scans { get; set; } = new List<Scan>();
    }
}

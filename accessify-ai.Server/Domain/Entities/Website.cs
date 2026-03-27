namespace accessify_ai.Server.Domain.Entities
{
    public class Website
    {
        public Guid Id { get; set; }
        public int SequenceId { get; set; }
        public string BaseUrl { get; set; } = string.Empty;

        public ICollection<Scan> Scans { get; set; } = new List<Scan>();
    }
}

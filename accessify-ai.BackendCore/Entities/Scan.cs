namespace accessify_ai.BackendCore.Entities
{
	public class Scan
	{
		public int Id { get; set; }
		public int Passes { get; set; }
		public DateTime ScanDate { get; set; } = DateTime.UtcNow;

		public int WebsiteId { get; set; }
		public Website Website { get; set; } = null!;

		public string UserId { get; set; } = string.Empty; //string because Id in IdentityUser is string by default
		public User User { get; set; } = null!;

		public List<Violation> Violations { get; set; } = new List<Violation>();
	}
}


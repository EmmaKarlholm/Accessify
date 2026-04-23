namespace accessify_ai.Server.Domain.Entities
{
	public class Scan // TODO: iterate over this, since design has changed
	{
		public Guid Id { get; set; }
		public int SequenceId { get; set; }
		public DateTime ScanDate { get; set; } = DateTime.UtcNow;

		public Guid WebsiteId { get; set; }
		public Website Website { get; set; } = null!;

		public string UserId { get; set; } = string.Empty; //string because Id in IdentityUser is string by default
		public User User { get; set; } = null!;

		public PolishedScanResult PolishedScanResult { get; set; } = null!;
	}
}

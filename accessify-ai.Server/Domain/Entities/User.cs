using Microsoft.AspNetCore.Identity;

namespace accessify_ai.Server.Domain.Entities
{
    public class User : IdentityUser
    {
        public ICollection<Scan> Scans { get; set; } = new List<Scan>();
        public ICollection<Website> Websites { get; set; } = new List<Website>();
        public string FullName { get; set; } = string.Empty;
    }
}

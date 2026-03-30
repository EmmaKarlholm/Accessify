using Microsoft.AspNetCore.Identity;

namespace accessify_ai.Server.Domain.Entities
{
    public class User : IdentityUser<string>
    {
        public ICollection<Scan> Scans { get; set; } = new List<Scan>();
        public string FullName { get; set; } = string.Empty;
    }
}

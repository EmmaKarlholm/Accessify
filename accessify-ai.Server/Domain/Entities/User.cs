using Microsoft.AspNetCore.Identity;

namespace accessify_ai.Server.Domain.Entities
{
    public class User : IdentityUser
    {
        public List<Scan> Scans { get; set; } = new List<Scan>();
    }
}

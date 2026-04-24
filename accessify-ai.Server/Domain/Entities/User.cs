using Microsoft.AspNetCore.Identity;

namespace accessify_ai.Server.Domain.Entities
{
    public class User : IdentityUser
    {
        public ICollection<UserWebsite> UserWebsites { get; set; } = new List<UserWebsite>();
        public string FullName { get; set; } = string.Empty;
    }
}

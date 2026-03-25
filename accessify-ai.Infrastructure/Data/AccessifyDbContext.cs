using accessify_ai.BackendCore.Entities;
using accessify_ai.Infrastructure.Data;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace accessify_ai.Infrastructure.Data
{
    public class AccessifyDbContext : IdentityDbContext<User>
    {
        public AccessifyDbContext(DbContextOptions<AccessifyDbContext> options) : base(options) { }

        public DbSet<Scan> Scans { get; set; }
        public DbSet<Violation> Violations { get; set; }
        public DbSet<Website> Websites { get; set; }
        public DbSet<SubPage> SubPages { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
        }
    }
}

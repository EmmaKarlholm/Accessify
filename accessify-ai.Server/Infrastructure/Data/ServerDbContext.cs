using accessify_ai.Server.Domain.Entities;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace accessify_ai.Infrastructure.Data
{
    public class SeverDbContext : IdentityDbContext<User>
    {
        public SeverDbContext(DbContextOptions<SeverDbContext> options) : base(options) { }

        public DbSet<Scan> Scans { get; set; }
        public DbSet<Website> Websites { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
        }
    }
}

using accessify_ai.Server.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;

namespace accessify_ai.Infrastructure.Data
{
    public class ServerDbContext : IdentityDbContext<User>
    {
        public ServerDbContext(DbContextOptions<ServerDbContext> options) : base(options) { }
        public DbSet<Scan> Scans => Set<Scan>();
        public DbSet<Website> Websites => Set<Website>();
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Scan>()
                .HasKey(s => s.Id);

            modelBuilder.Entity<Website>()
                .HasKey(w => w.Id);

            modelBuilder.Entity<Scan>()
                .HasOne(s => s.Website)
                .WithMany(w => w.Scans)
                .HasForeignKey(s => s.WebsiteId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Scan>()
                .HasOne(s => s.User)
                .WithMany(u => u.Scans)
                .HasForeignKey(s => s.UserId)
                .OnDelete(DeleteBehavior.Restrict);
        }
    }
}

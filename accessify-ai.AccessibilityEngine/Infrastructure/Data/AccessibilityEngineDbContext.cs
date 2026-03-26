using Microsoft.EntityFrameworkCore;
using AccessibilityEngine.Domain.Entities;

namespace AccessibilityEngine.Infrastructure.Data
{
    public class AccessibilityEngineDbContext : DbContext
    {
        public AccessibilityEngineDbContext(DbContextOptions<AccessibilityEngineDbContext> options) : base(options) { }

        public DbSet<Violation> Violations => Set<Violation>();
        public DbSet<ScanResult> ScanResults => Set<ScanResult>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Violation>()
                .HasOne(v => v.ScanResult)
                .WithMany(sr => sr.Violations)
                .HasForeignKey(v => v.ScanResultId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Violation>()
                .HasKey(v => v.ViolationId);

            modelBuilder.Entity<ScanResult>()
                .HasKey(sr => sr.ScanResultId);

        }
    }
}
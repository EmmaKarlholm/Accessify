using Microsoft.EntityFrameworkCore;
using AccessibilityEngine.Domain.Entities;

namespace AccessibilityEngine.Infrastructure.Data
{
    public class AccessibilityEngineDbContext : DbContext
    {
        public AccessibilityEngineDbContext(DbContextOptions<AccessibilityEngineDbContext> options) : base(options) { }

        public DbSet<ScanResult> ScanResults => Set<ScanResult>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<ScanResult>(builder =>
            {
                builder
                    .HasKey(sr => sr.Id);

                builder
                    .Property(sr => sr.SequenceId)
                    .ValueGeneratedOnAdd();

                builder
                    .HasIndex(sr => sr.SequenceId);

                builder
                    .Property(sr => sr.AxeResultJson)
                    .HasColumnType("jsonb")
                    .IsRequired();
            });
        }
    }
}
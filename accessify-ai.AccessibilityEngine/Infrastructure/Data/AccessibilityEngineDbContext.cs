using Microsoft.EntityFrameworkCore;
using AccessibilityEngine.Domain.Entities;
using AccessibilityEngine.Domain.ValueObjects;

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

            modelBuilder.Entity<Violation>(builder =>
            {
                builder
                    .HasOne(v => v.ScanResult)
                    .WithMany(sr => sr.Violations)
                    .HasForeignKey(v => v.ScanResultId)
                    .OnDelete(DeleteBehavior.Cascade);

                builder
                    .HasKey(v => v.Id);

                builder
                    .Property(e => e.SequenceId)
                    .ValueGeneratedOnAdd();

                builder
                    .HasIndex(e => e.SequenceId);
            });

            modelBuilder.Entity<ScanResult>(builder =>
            {
                builder
                    .HasKey(sr => sr.Id);

                builder
                    .Property(sr => sr.SequenceId)
                    .ValueGeneratedOnAdd();

                builder
                    .HasIndex(sr => sr.SequenceId);
            });

            modelBuilder.Entity<Violation>(builder =>
            {
                builder
                    .Property(v => v.Nodes)
                    .HasColumnType("jsonb");
            });

            modelBuilder.Entity<AxeNode>(builder =>
            {
                builder
                    .Property(a => a.Any)
                    .HasColumnType("jsonb");    

                builder
                    .Property(a => a.All)
                    .HasColumnType("jsonb");   

                builder
                    .Property(a => a.None)
                    .HasColumnType("jsonb");           
            });
        }
    }
}
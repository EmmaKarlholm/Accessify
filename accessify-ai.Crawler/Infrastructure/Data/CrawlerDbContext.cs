using Crawler.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace accessify_ai.Infrastructure.Data
{
    public class CrawlerDbContext : DbContext
    {

        public DbSet<CrawlTarget> CrawlTargets => Set<CrawlTarget>();
        public DbSet<SubPage> SubPages => Set<SubPage>();

        public CrawlerDbContext(DbContextOptions<CrawlerDbContext> options) : base(options) { }
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<CrawlTarget>(builder =>
            {
                builder
                    .HasKey(ct => ct.Id);

                builder
                    .Property(e => e.SequenceId)
                    .ValueGeneratedOnAdd();

                builder
                    .HasIndex(e => e.SequenceId);
            });

            modelBuilder.Entity<SubPage>(builder =>
            {
                builder.HasKey(sp => sp.Id);

                builder
                    .HasOne(sp => sp.CrawlTarget)
                    .WithMany(ct => ct.DisoveredPages)
                    .HasForeignKey(sp => sp.CrawlTargetId)
                    .OnDelete(DeleteBehavior.Cascade);

                builder
                    .Property(e => e.SequenceId)
                    .ValueGeneratedOnAdd();

                builder
                    .HasIndex(e => e.SequenceId);
            });
        }
    }
}

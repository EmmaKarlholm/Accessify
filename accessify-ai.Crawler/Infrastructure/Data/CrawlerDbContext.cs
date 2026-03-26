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

            modelBuilder.Entity<CrawlTarget>()
                .HasKey(ct => ct.Id);

            modelBuilder.Entity<SubPage>()
                .HasKey(sp => sp.Id);

            modelBuilder.Entity<SubPage>()
                .HasOne(sp => sp.CrawlTarget)
                .WithMany(ct => ct.SubPages)
                .HasForeignKey(sp => sp.CrawlTargetId)
                .OnDelete(DeleteBehavior.Cascade);
        }
    }
}

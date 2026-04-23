using accessify_ai.Server.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.Net.Http.Headers;

namespace accessify_ai.Infrastructure.Data
{
    public class ServerDbContext : IdentityDbContext<User>
    {
        public ServerDbContext(DbContextOptions<ServerDbContext> options) : base(options) { }
        public DbSet<Scan> Scans => Set<Scan>();
        public DbSet<Website> Websites => Set<Website>();
        public DbSet<PolishedScanResult> PolishedScanResults => Set<PolishedScanResult>();
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<User>(builder =>
            {
                builder
                    .Property(u => u.FullName)
                    .IsRequired()
                    .HasMaxLength(100);
            });

            modelBuilder.Entity<Website>(builder =>
            {
                builder
                    .HasKey(w => w.Id);

                builder
                    .Property(e => e.SequenceId)
                    .ValueGeneratedOnAdd();

                builder
                    .HasIndex(e => e.SequenceId);

                builder
                    .HasIndex(e => new { e.UserId, e.BaseUrl })
                    .IsUnique();

                builder
                    .HasOne(w => w.User)
                    .WithMany(u => u.Websites)
                    .HasForeignKey(w => w.UserId)
                    .OnDelete(DeleteBehavior.Cascade);
            });

            modelBuilder.Entity<PolishedScanResult>(builder =>
            {
                builder.HasKey(psr => psr.Id);

                builder
                    .Property(psr => psr.BaseUrl)
                    .IsRequired();

                builder
                    .Property(psr => psr.AxeResults)
                    .IsRequired();

                builder
                    .HasOne(psr => psr.Scan)
                    .WithOne(s => s.PolishedScanResult);
            });

            modelBuilder.Entity<Scan>(builder =>
            {
                builder.HasKey(s => s.Id);

                builder
                    .HasOne(s => s.Website)
                    .WithMany(w => w.Scans)
                    .HasForeignKey(s => s.WebsiteId)
                    .OnDelete(DeleteBehavior.Cascade);

                builder
                    .HasOne(s => s.User)
                    .WithMany(u => u.Scans)
                    .HasForeignKey(s => s.UserId)
                    .OnDelete(DeleteBehavior.Restrict);

                builder
                    .Property(e => e.SequenceId)
                    .ValueGeneratedOnAdd();

                builder
                    .HasIndex(e => e.SequenceId);

                builder
                    .HasOne(s => s.PolishedScanResult)
                    .WithOne(psr => psr.Scan)
                    .OnDelete(DeleteBehavior.Cascade);
            });
        }
    }
}

using accessify_ai.Server.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.Net.Http.Headers;
using Microsoft.Net.Http.Headers;

namespace accessify_ai.Infrastructure.Data
{
    public class ServerDbContext : IdentityDbContext<User>
    {
        public ServerDbContext(DbContextOptions<ServerDbContext> options) : base(options) { }
        public DbSet<Scan> Scans => Set<Scan>();
        public DbSet<Website> Websites => Set<Website>();
        public DbSet<UserWebsite> UserWebsites => Set<UserWebsite>();
        public DbSet<SubPage> SubPages => Set<SubPage>();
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
            });

            modelBuilder.Entity<UserWebsite>(builder =>
            {
                builder.HasKey(uw => uw.Id);

                builder
                    .HasOne(uw => uw.User)
                    .WithMany(u => u.UserWebsites)
                    .HasForeignKey(uw => uw.UserId)
                    .OnDelete(DeleteBehavior.Cascade);

                builder
                    .HasOne(uw => uw.Website)
                    .WithMany(w => w.UserWebsites)
                    .HasForeignKey(uw => uw.WebsiteId)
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
                    .HasOne(s => s.UserWebsite)
                    .WithMany(uw => uw.Scans)
                    .HasForeignKey(s => s.UserWebsiteId)
                    .OnDelete(DeleteBehavior.Cascade);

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
                    .HasOne(sp => sp.Website)
                    .WithMany(w => w.SubPages)
                    .HasForeignKey(sp => sp.WebsiteId)
                    .OnDelete(DeleteBehavior.Cascade);

                builder
                    .Property(e => e.SequenceId)
                    .ValueGeneratedOnAdd();

                builder
                    .HasIndex(e => e.SequenceId);

                builder
                    .HasOne(s => s.PolishedScanResult)
                    .WithOne(psr => psr.Scan)
                    .OnDelete(DeleteBehavior.Cascade);

                builder
                    .HasOne(s => s.PolishedScanResult)
                    .WithOne(psr => psr.Scan)
                    .OnDelete(DeleteBehavior.Cascade);
            });
        }
    }
}

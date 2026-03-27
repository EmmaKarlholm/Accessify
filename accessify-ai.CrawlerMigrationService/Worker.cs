using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using accessify_ai.Infrastructure.Data;
using accessify_ai.Crawler.Infrastructure.Data;

namespace accessify_ai.CrawlerMigrationService;

public class Worker(
    IServiceProvider serviceProvider,
    IHostApplicationLifetime hostLifetime,
    ILogger<Worker> logger) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        logger.LogInformation("Starting database migration...");

        try
        {
            using var scope = serviceProvider.CreateScope();
            //TODO: Replace  with the actual context for this project
            var dbContext = scope.ServiceProvider.GetRequiredService<CrawlerDbContext>();

            await dbContext.Database.MigrateAsync(stoppingToken);

            logger.LogInformation("Migration successful.");
        }
        catch (Exception ex)
        {
            logger.LogError(ex, "An error occurred while migrating the database.");
            Environment.ExitCode = 1; // Signal failure to Aspire
        }
        finally
        {
            hostLifetime.StopApplication();
        }
    }
}
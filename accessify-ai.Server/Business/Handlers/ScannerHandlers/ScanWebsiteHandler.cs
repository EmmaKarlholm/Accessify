using accessify_ai.Server.Domain.Commands.ScannerCommands;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Infrastructure.Data.Interfaces;
using Wolverine;

namespace accessify_ai.Server.Business.Handlers.ScannerHandlers
{
    public class ScanWebsiteHandler
    {
        public async Task<PolishedScanResult?> HandleAsync(StartScanCommand cmd, IScanRepository _scanRepository, IWebsiteRepository _websiteRepository, IMessageBus bus, CancellationToken ct)
        {
            var userWebsite = await _websiteRepository.GetUserWebsiteById(cmd.userWebsiteId);

            if (userWebsite is null)
                throw new InvalidOperationException($"User website with ID {cmd.userWebsiteId} not found");

            var scan = new Scan { UserWebsite = userWebsite };
            await _scanRepository.CreateScan(scan);

            var website = userWebsite.Website;

            // Checks if there exists a scan result that is less than 1 minute old and returns it if it exists
            var latestScanResult = website.PolishedScanResults.MaxBy(psr => psr.ScanResultDateTime);
            if (latestScanResult != null && DateTime.UtcNow - latestScanResult.ScanResultDateTime > TimeSpan.FromMinutes(1))
            {
                _scanRepository.InsertPolishedScanResult(latestScanResult, scan);
                return latestScanResult;
            }

            // TODO: Change the UrlList logic to automatically start a new crawl
            // if the last website crawl is > 1 minute old. Current version is
            // a mockup so that i can continue. 
            var urlList = new List<string>
            {
                website.BaseUrl
            };

            foreach (var subpage in website.SubPages)
            {
                urlList.Add(subpage.BaseUrl);
            }

            await _scanRepository.CreatePolishedScanResult
            (
                new PolishedScanResult
                {
                    BaseUrl = website.BaseUrl,
                    Website = website,
                    ExpectedAmount = urlList.Count()
                    // Initiated with an empty list of results
                }, scan);

            // Publishes ScanWebsiteCommand to accessify_engine_queue
            // RabbitMQ setup can be found in Program.cs
            foreach (var url in urlList)
            {
                await bus.PublishAsync(new ScanWebsiteCommand
                (
                    scan.Id,
                    scan.PolishedScanResult.Id,
                    url
                ));
            }

            // Scan started, no cached result
            return null;
        }
    }
}
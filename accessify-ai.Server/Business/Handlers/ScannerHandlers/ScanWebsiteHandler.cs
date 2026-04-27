using accessify_ai.Server.Domain.Commands.ScannerCommands;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Infrastructure.Data.Interfaces;
using Wolverine;

namespace accessify_ai.Server.Business.Handlers.ScannerHandlers
{
    public class ScanWebsiteHandler
    {
        public async Task<ScanWebsiteCommand> HandleAsync(StartScanCommand cmd, IScanRepository _scanRepository, IWebsiteRepository _websiteRepository, CancellationToken ct)
        {
            var userWebsite = await _websiteRepository.GetUserWebsiteById(cmd.userWebsiteId);

            if (userWebsite is null)
                throw new InvalidOperationException($"User website with ID {cmd.userWebsiteId} not found");

            var scan = new Scan { UserWebsite = userWebsite };
            await _scanRepository.CreateScan(scan);

            // TODO: Change the UrlList logic to automatically start a new crawl
            // if the last website crawl is > 1 minute old. Current version is
            // a mockup so that i can continue. 
            var urlList = new List<string>();
            var website = userWebsite!.Website;

            urlList.Add(website.BaseUrl);

            foreach (var subpage in website.SubPages)
            {
                urlList.Add(subpage.BaseUrl);
            }

            // Publishes ScanWebsiteCommand to accessify_engine_queue
            // RabbitMQ setup can be found in Program.cs
            return new ScanWebsiteCommand
            {
                ScanId = scan.Id,
                BaseUrl = userWebsite!.Website.BaseUrl,
                Urls = urlList
            };
        }
    }
}
using accessify_ai.Server.Domain.Commands.ScannerCommands;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Infrastructure.Data.Interfaces;
using Wolverine;

namespace accessify_ai.Server.Business.Handlers.ScannerHandlers
{
    public class ScanWebsiteHandler
    {
        public ScanWebsiteCommand HandleAsync(StartScanCommand cmd, IScanRepository _scanRepository, IMessageBus bus, CancellationToken ct)
        {
            var scan = new Scan { UserWebsite = cmd.UserWebsite };
            _scanRepository.CreateScan(scan);

            // TODO: Change the UrlList logic to automatically start a new crawl
            // if the last website crawl is > 1 minute old. Current version is
            // a mockup so that i can continue. 
            var urlList = new List<string>();
            var website = cmd.UserWebsite.Website;

            urlList.Add(website.BaseUrl);
            
            foreach(var subpage in website.SubPages)
            {
                urlList.Add(subpage.BaseUrl);
            }

            return new ScanWebsiteCommand
            {
                ScanId = scan.Id,
                BaseUrl = cmd.UserWebsite.Website.BaseUrl,
                Urls = urlList
            };
        }
    }
}
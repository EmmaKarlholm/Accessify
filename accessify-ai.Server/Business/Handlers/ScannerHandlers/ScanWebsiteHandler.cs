

using accessify_ai.Server.Domain.Commands.ScannerCommands;
using accessify_ai.Server.Infrastructure.Data.Interfaces;

namespace accessify_ai.Server.Business.Handlers.ScannerHandlers
{
    public static class ScanWebsiteHandler
    {
        public static async Task HandleAsync(ReceiveScanResultCommand cmd, IScanRepository scanRepository, CancellationToken ct)
        {
            throw new NotImplementedException();
        }
    }
}
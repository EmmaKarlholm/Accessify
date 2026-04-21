using accessify_ai.Server.Domain.Commands.WebsiteCommands;
using accessify_ai.Server.Infrastructure.Data.Interfaces;
using Wolverine;

namespace accessify_ai.Server.Business.Handlers
{
    public class CreateWebsiteMiddleware
    {
        public static async Task<HandlerContinuation> Before(
            CreateWebsiteCommand cmd,
            IWebsiteRepository repository,
            CancellationToken ct,
            ILogger<CreateWebsiteMiddleware> logger
        )
        {
            int existingWebsites = await repository.AmountOfWebsitesByUserId(cmd.UserId, ct);
            if (existingWebsites >= 50)
            {
                logger.LogError("User {UserId} attempted to create a 51st website", cmd.UserId);
                throw new InvalidOperationException("You may only have 50 websites saved.");
            }

            return HandlerContinuation.Continue;
        }
    }
}
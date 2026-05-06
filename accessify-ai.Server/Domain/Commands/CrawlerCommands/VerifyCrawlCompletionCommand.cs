using Wolverine;

namespace accessify_ai.Server.Domain.Commands.CrawlerCommands
{
    public record VerifyCrawlCompletionCommand(Guid SagaId, string UserId) : TimeoutMessage(TimeSpan.FromSeconds(5));
}

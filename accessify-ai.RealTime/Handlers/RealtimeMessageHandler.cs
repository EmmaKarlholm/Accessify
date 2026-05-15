using accessify_ai.RealTime.Domain.Events;
using accessify_ai.RealTime.Hubs;
using Microsoft.AspNetCore.SignalR;

namespace accessify_ai.RealTime.Handlers
{
    public static class RealtimeMessageHandler
    {
        public static Task Handle(
            RealtimeMessageEvent message,
            IHubContext<RealtimeHub, IRealtimeClient> hub,
            CancellationToken cancellationToken)
        {
            // TODO: If/when we move to groups add connections to a group in RealtimeHub (e.g., "user:{id}")
            // then call hub.Clients.Group($"user:{id}") here. Left it as a todo just so someone can sanity check me on this.
            return hub.Clients.User(message.UserId).RealtimeMessage(message);
        }
    }
}

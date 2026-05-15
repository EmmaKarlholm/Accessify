using accessify_ai.RealTime.Domain.Events;
using Microsoft.AspNetCore.SignalR;

namespace accessify_ai.RealTime.Hubs
{
    public interface IRealtimeClient
    {
        Task RealtimeMessage(RealtimeMessageEvent message);
        Task PageDiscovered(PageDiscoveredEvent @event);
    }

    public sealed class RealtimeHub : Hub<IRealtimeClient>
    {
    }
}

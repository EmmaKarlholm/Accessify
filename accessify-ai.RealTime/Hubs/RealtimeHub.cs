using Microsoft.AspNetCore.SignalR;

namespace accessify_ai.RealTime.Hubs;

public interface IRealtimeClient
{
    Task RealtimeMessage(RealtimeMessage message);
}

public sealed class RealtimeHub : Hub<IRealtimeClient>
{
}

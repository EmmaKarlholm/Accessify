using Microsoft.AspNetCore.SignalR;

namespace accessify_ai.RealTime.Hubs
{
    public sealed class QueryStringUserIdProvider : IUserIdProvider
    {
        public string? GetUserId(HubConnectionContext connection)
        {
            var httpContext = connection.GetHttpContext();
            var userId = httpContext?.Request.Query["userId"].ToString();
            return string.IsNullOrWhiteSpace(userId) ? null : userId;
        }
    }
}

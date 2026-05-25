using Wolverine.Attributes;

namespace accessify_ai.RealTime.Domain.Events
{
    [MessageIdentity("realtime-message")]
    public sealed record RealtimeMessageEvent(
        string UserId,
        string Type,
        Guid? SubjectId,
        string Message,
        double? Progress,
        DateTimeOffset Timestamp
    );
}

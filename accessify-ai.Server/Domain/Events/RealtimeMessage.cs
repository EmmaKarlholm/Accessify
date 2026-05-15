using Wolverine.Attributes;

namespace accessify_ai.Server.Domain.Events
{
    [MessageIdentity("realtime-message")]
    public record RealtimeMessage(
        string UserId,
        string Type,
        string? SubjectId,
        string Message,
        double? Progress,
        DateTimeOffset Timestamp
    );
}

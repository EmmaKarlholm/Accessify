namespace accessify_ai.RealTime.Hubs;

public sealed record RealtimeMessage(
    string UserId,
    string Type,
    string? SubjectId,
    string Message,
    double? Progress,
    DateTimeOffset Timestamp
);

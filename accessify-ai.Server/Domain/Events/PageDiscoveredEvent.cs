namespace accessify_ai.Server.Domain.Events;

public record PageDiscoveredEvent(
    Guid Id,
    Uri Uri
);

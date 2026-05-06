using Wolverine.Attributes;

namespace accessify_ai.AccessibilityEngine.Domain.Events
{
    [MessageIdentity("page-discovered")]
    public record PageDiscoveredEvent(
        Guid JobId,
        Guid ScanId,
        Guid PolishedScanResultId,
        string UserId,
        string Url
    );
}

using Microsoft.AspNetCore.Mvc;

namespace accessify_ai.Server.Presentation.Scanners
{
    public static class ScannerEndpoints
    {
        public static void MapScannerEndpoints(this IEndpointRouteBuilder app)
        {
            var group = app.MapGroup("/api/scans").WithTags("Scans");

            // group.MapPost(
            //     "/",
            //     async Task<Results<Created<ScanResultDto>, BadRequest<string>>>
            //     (
            //         ScanResultDto scanResult,
            //         // Add any dependencies you need, e.g., IMessageBus, ILogger, etc.
            //         CancellationToken ct
            //     ) =>
            //     {
            //         // Handle the incoming scan result, e.g., save to DB, trigger notifications, etc.
            //         // Return appropriate response
            //         return TypedResults.Created($"/api/scans/{scanResult.Id}", scanResult);
            //     }
            // ).RequireAuthorization(); // Add auth if neededTtC0DMjy5CjZkgCEytRrEa
        }
    }
}
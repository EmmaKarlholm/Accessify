using accessify_ai.Server.Domain.Commands.ScannerCommands;
using accessify_ai.Server.Domain.DTOs.ScannerDtos;
using Wolverine;
using Microsoft.AspNetCore.Http.HttpResults;

namespace accessify_ai.Server.Presentation.Scanners
{
    public static class ScannerEndpoints
    {
        public static void MapScannerEndpoints(this IEndpointRouteBuilder app)
        {
            var group = app.MapGroup("/api/scans").WithTags("Scans");

            group.MapPost(
                "/",
            async Task<Ok>
            (
                StartScanRequest req,
                IMessageBus bus,
                CancellationToken ct
            ) =>
            {
                var cmd = new StartScanCommand(req.userWebsiteId);
                await bus.InvokeAsync(cmd, ct);
                return TypedResults.Ok();
            });

            group.MapPost(
                "/results",
                async Task<Created>
                (
                    ReceiveScanResultRequest req,
                    IMessageBus bus,
                    CancellationToken ct
                ) =>
                {
                    var cmd = new ReceiveScanResultCommand
                    (
                        req.ScanId,
                        req.BaseUrl,
                        req.AxeResults
                    );

                    await bus.InvokeAsync(cmd, ct);
                    return TypedResults.Created();
                }
            ).RequireAuthorization();
        }
    }
}
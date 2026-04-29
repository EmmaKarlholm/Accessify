using accessify_ai.Server.Domain.Commands.ScannerCommands;
using accessify_ai.Server.Domain.DTOs.ScannerDtos;
using Wolverine;
using Microsoft.AspNetCore.Http.HttpResults;
using accessify_ai.Server.Domain.Entities;

namespace accessify_ai.Server.Presentation.Scanners
{
    public static class ScannerEndpoints
    {
        public static void MapScannerEndpoints(this IEndpointRouteBuilder app)
        {
            var group = app.MapGroup("/api/scans").WithTags("Scans");

            group.MapPost(
                "/",
            async Task<Results<Ok<PolishedScanResult>, Accepted>>
            (
                StartScanRequest req,
                IMessageBus bus,
                CancellationToken ct
            ) =>
            {
                var cmd = new StartScanCommand(req.userWebsiteId);
                var result = await bus.InvokeAsync<PolishedScanResult?>(cmd, ct);

                if (result is not null)
                    return TypedResults.Ok(result);

                return TypedResults.Accepted("Scanning job started");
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
                        req.PolishedScanResultId,
                        req.AxeResults
                    );

                    await bus.InvokeAsync(cmd, ct);
                    return TypedResults.Created();
                }
            ).RequireAuthorization();
        }
    }
}
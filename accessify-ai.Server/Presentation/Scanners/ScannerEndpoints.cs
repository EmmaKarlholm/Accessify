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
                "/results",
                async Task<Results<ValidationProblem, Ok, BadRequest>>
                (
                    ReceiveScanResultRequest req,
                    IMessageBus bus,
                    CancellationToken ct
                ) =>
                {
                    return TypedResults.Ok();
                }
            ).RequireAuthorization();
        }
    }
}
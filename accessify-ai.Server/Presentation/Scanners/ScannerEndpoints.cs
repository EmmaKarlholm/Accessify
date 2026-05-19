using accessify_ai.Server.Domain.Commands.ScannerCommands;
using accessify_ai.Server.Domain.DTOs.ScannerDtos;
using accessify_ai.Server.Domain.Exceptions;
using Wolverine;
using Microsoft.AspNetCore.Http.HttpResults;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.AccessibilityEngine.Domain.DTOs;
using accessify_ai.AccessibilityEngine.Domain.Commands.ScannerCommands;
using System.Security.Claims;
using Microsoft.Extensions.Caching.Hybrid;
using JasperFx.Core;

namespace accessify_ai.Server.Presentation.Scanners
{
    public static class ScannerEndpoints
    {
        public static void MapScannerEndpoints(this IEndpointRouteBuilder app)
        {
            var group = app.MapGroup("/api/scans").WithTags("Scans");

            group.MapPost(
                "/",
            async Task<Results<Ok<PolishedScanResult>, Accepted, JsonHttpResult<ScanErrorResponse>>>
            (
                StartScanRequest req,
                ClaimsPrincipal user,
                IMessageBus bus,
                HybridCache cache,
                CancellationToken ct
            ) =>
            {
                var userId = user.FindFirstValue(ClaimTypes.NameIdentifier)
                    ?? throw new InvalidOperationException("User ID claim not found");
                var cmd = new StartScanCommand(userId, req.UserWebsiteId);
                try
                {
                    var result = await bus.InvokeAsync<PolishedScanResult?>(cmd, ct);

                    // Remove old Scan cache
                    await cache.RemoveAsync($"user-{userId}-website-{req.UserWebsiteId}-scanid", ct);

                    if (result is not null)
                        return TypedResults.Ok(result);

                    return TypedResults.Accepted("Scanning job started");
                }
                catch (TargetUnreachableException ex)
                {
                    return TypedResults.Json(
                        new ScanErrorResponse("TARGET_UNREACHABLE", ex.Message),
                        statusCode: StatusCodes.Status503ServiceUnavailable
                    );
                }
            }).RequireAuthorization();

            group.MapPost(
                "/results",
                async Task<Created>
                (
                    RecieveBatchedScanResultsDto req,
                    IMessageBus bus,
                    CancellationToken ct
                ) =>
                {
                    await bus.PublishAsync(new ProcessScanCommand(
                        req.ScanResults
                    ));

                    return TypedResults.Created();
                }
            );

            group.MapGet(
                "/{scanId:guid}",
                async Task<Results<Ok<ScanResponseDto>, NotFound>>
                (
                    Guid scanId,
                    IMessageBus bus,
                    HybridCache cache,
                    CancellationToken ct
                ) =>
                {
                    var cacheKey = $"scan-{scanId}";

                    var result = await cache.GetOrCreateAsync(
                        cacheKey,
                        async cancel => await bus.InvokeAsync<ScanResponseDto>(new GetScanCommand(scanId), cancel),
                        cancellationToken: ct
                    );

                    return result is null
                        ? TypedResults.NotFound()
                        : TypedResults.Ok(result);
                }
            );
            group.MapGet(
                "/me",
                async Task<Results<Ok<List<ScanUserResponseDto>>, NotFound>>
                (
                    [AsParameters] GetScanRequest req,
                    ClaimsPrincipal user,
                    IMessageBus bus,
                    HybridCache cache,
                    CancellationToken ct
                ) =>
                {
                    var userId = user.FindFirstValue(ClaimTypes.NameIdentifier)
                        ?? throw new InvalidOperationException("User ID claim not found");

                    var scanIdsCombined = req.ScanIds is not null ? string.Join(",", req.ScanIds) : "all";
                    var userWebsiteIdsCombined = req.UserWebsiteIds is not null ? string.Join(",", req.UserWebsiteIds) : "none";
                    var cacheKey = $"user-{userId}-scans-{scanIdsCombined}-websites-{userWebsiteIdsCombined}-limit-{req.Limit}";

                    var result = await cache.GetOrCreateAsync(
                        cacheKey,
                        async cancel => await bus.InvokeAsync<List<ScanUserResponseDto>>(
                            new GetMyScanCommand(
                                userId,
                                req.ScanIds,
                                req.WebsiteBaseUrls,
                                req.UserWebsiteIds,
                                req.From,
                                req.To,
                                req.Limit
                            ), cancel),
                        new HybridCacheEntryOptions
                        {
                            Expiration = TimeSpan.FromSeconds(5),
                            LocalCacheExpiration = TimeSpan.FromSeconds(5)
                        },
                        cancellationToken: ct
                    );

                    return result is null || result.Count == 0
                        ? TypedResults.NotFound()
                        : TypedResults.Ok(result);
                }
            ).RequireAuthorization();
            group.MapGet(
                "/me/{userWebsiteId:guid}",
                async Task<Results<Ok<ScanIdResponseDto>, NotFound>>
                (
                    Guid userWebsiteId,
                    ClaimsPrincipal user,
                    IMessageBus bus,
                    HybridCache cache,
                    CancellationToken ct
                ) =>
                {
                    var userId = user.FindFirstValue(ClaimTypes.NameIdentifier)
                        ?? throw new InvalidOperationException("User ID claim not found");

                    var cacheKey = $"user-{userId}-website-{userWebsiteId}-scanid";

                    var result = await cache.GetOrCreateAsync(
                        cacheKey,
                        async cancel => await bus.InvokeAsync<ScanIdResponseDto>(new GetScanIdCommand(userWebsiteId, userId), cancel),
                        new HybridCacheEntryOptions
                        {
                            Expiration = TimeSpan.FromSeconds(5),
                            LocalCacheExpiration = TimeSpan.FromSeconds(5)
                        },
                        cancellationToken: ct
                    );

                    return result is null
                        ? TypedResults.NotFound()
                        : TypedResults.Ok(result);
                }
            ).RequireAuthorization();
        }
    }
}
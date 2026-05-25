using System.Security.Claims;
using accessify_ai.Server.Domain.Commands.ScannerCommands;
using accessify_ai.Server.Domain.Commands.WebsiteCommands;
using accessify_ai.Server.Domain.DTOs.WebsiteDtos;
using FluentValidation;
using JasperFx.Core;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.Extensions.Caching.Hybrid;
using Wolverine;

namespace accessify_ai.Server.Presentation.Websites
{
    public static class WebsiteEndpoints
    {
        public static void MapWebsiteEndpoints(this IEndpointRouteBuilder app)
        {
            var group = app.MapGroup("/api/websites")
                .WithTags("Websites")
                .RequireAuthorization();

            group.MapPost(
                "/",
                async Task<Results<UnauthorizedHttpResult, ValidationProblem, Conflict<string>, Created<CreateWebsiteResponse>>>
                    (
                        CreateWebsiteRequest req,
                        IMessageBus bus,
                        IValidator<CreateWebsiteCommand> validator,
                        ClaimsPrincipal loggedInUser,
                        HybridCache cache,
                        CancellationToken ct
                    ) =>
                {
                    var currentUserId = loggedInUser.FindFirstValue(ClaimTypes.NameIdentifier);

                    if (currentUserId is null)
                        return TypedResults.Unauthorized();

                    var newWebsite = new CreateWebsiteCommand
                    (
                        req.Title,
                        req.BaseURL,
                        currentUserId
                    );

                    var validationResult = await validator.ValidateAsync(newWebsite, ct);

                    if (!validationResult.IsValid)
                    {
                        return TypedResults.ValidationProblem(validationResult.ToDictionary());
                    }

                    var result = await bus.InvokeAsync<CreateWebsiteResult?>(newWebsite, ct);

                    if (result is null)
                    {
                        return TypedResults.Conflict("Failure when adding website.");
                    }

                    if (result.ErrorList.Count > 0)
                    {
                        return TypedResults.Conflict(string.Join(" ", result.ErrorList));
                    }

                    if (result.Website is null)
                    {
                        return TypedResults.Conflict("Website response was unknown.");
                    }

                    // Start the scan synchronously after the website creation transaction is fully committed
                    await bus.InvokeAsync(new StartScanCommand(currentUserId, result.Website.siteId), ct);

                    await cache.RemoveByTagAsync($"user-{currentUserId}-websites-tag", ct);

                    return TypedResults.Created(
                        $"/api/users/websites/{result.Website.siteId}",
                        result.Website
                    );
                })
                .RequireRateLimiting("WebsiteAddRateLimit");

            group.MapGet("/", async Task<Results<UnauthorizedHttpResult, Ok<List<GetWebsitesResponse>>>> (
                IMessageBus bus,
                ClaimsPrincipal loggedInUser,
                HybridCache cache,
                CancellationToken ct
            ) =>
            {
                var currentUserId = loggedInUser.FindFirstValue(ClaimTypes.NameIdentifier);
                if (currentUserId is null) return TypedResults.Unauthorized();

                var cacheKey = $"user-{currentUserId}-websites-list";
                var tags = new[] { $"user-{currentUserId}-websites-tag" };

                var result = await cache.GetOrCreateAsync(
                    cacheKey,
                    async cancel => await bus.InvokeAsync<List<GetWebsitesResponse>>(new GetWebsitesCommand(currentUserId), cancel),
                    tags: tags,
                    cancellationToken: ct
                );

                return TypedResults.Ok(result);
            });

            group.MapPatch("/title/{id:guid}", async Task
                <Results<Ok<UpdateUserWebsiteResponse>,
                UnauthorizedHttpResult,
                ValidationProblem,
                NotFound,
                Conflict<string>,
                BadRequest<UpdateUserWebsiteResponse>>>
            (
                Guid id,
                UpdateUserWebsiteTitleRequest req,
                ClaimsPrincipal loggedInUser,
                IMessageBus bus,
                IValidator<UpdateUserWebsiteTitleCommand> validator,
                HybridCache cache,
                CancellationToken ct
            ) =>
            {
                var currentUserId = loggedInUser.FindFirstValue(ClaimTypes.NameIdentifier);

                if (currentUserId is null)
                {
                    return TypedResults.Unauthorized();
                }

                var cmd = new UpdateUserWebsiteTitleCommand(id, currentUserId, req.Title);

                var validationResult = await validator.ValidateAsync(cmd, ct);

                if (!validationResult.IsValid)
                {
                    return TypedResults.ValidationProblem(validationResult.ToDictionary());
                }

                var result = await bus.InvokeAsync<UpdateUserWebsiteResponse>(cmd, ct);

                if (result.IsDuplicate)
                {
                    return TypedResults.Conflict("You already have a website with this title in your dashboard.");
                }

                if (!result.Succeeded)
                {
                    return TypedResults.BadRequest(result);
                }

                await cache.RemoveByTagAsync($"user-{currentUserId}-websites-tag", ct);

                return TypedResults.Ok(result);
            });

            group.MapDelete("/{id:guid}", async Task
                <Results<Ok<string>,
                UnauthorizedHttpResult,
                ValidationProblem,
                NotFound,
                BadRequest<string>>>
            (
                Guid id,
                ClaimsPrincipal loggedInUser,
                IMessageBus bus,
                IValidator<DeleteUserWebsiteCommand> validator,
                HybridCache cache,
                CancellationToken ct
            ) =>
            {
                var currentUserId = loggedInUser.FindFirstValue(ClaimTypes.NameIdentifier);

                if (currentUserId is null)
                {
                    return TypedResults.Unauthorized();
                }

                var cmd = new DeleteUserWebsiteCommand(id, currentUserId);

                var validationResult = await validator.ValidateAsync(cmd, ct);

                if (!validationResult.IsValid)
                {
                    return TypedResults.ValidationProblem(validationResult.ToDictionary());
                }

                var result = await bus.InvokeAsync<bool>(cmd, ct);

                if (!result)
                {
                    return TypedResults.NotFound();
                }

                await cache.RemoveByTagAsync($"user-{currentUserId}-websites-tag", ct);

                return TypedResults.Ok("Website successfully deleted.");
            });

            group.MapGet(
                "/summary",
                async Task<Results<Ok<List<GetUserWebsiteSummaryResponse>>, NotFound>>
                (
                    ClaimsPrincipal user,
                    IMessageBus bus,
                    HybridCache cache,
                    CancellationToken ct
                ) =>
                {
                    var userId = user.FindFirstValue(ClaimTypes.NameIdentifier)
                        ?? throw new InvalidOperationException("User ID claim not found");

                    var cacheKey = $"user-{userId}-websites-summary";
                    var tags = new[] { $"user-{userId}-websites-tag" };

                    var result = await cache.GetOrCreateAsync(
                        cacheKey,
                        async cancel => await bus.InvokeAsync<List<GetUserWebsiteSummaryResponse>>(new GetUserWebsiteSummaryCommand(userId), cancel),
                        tags: tags,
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

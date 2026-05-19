using System.Security.Claims;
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
                CancellationToken ct
            ) =>
            {
                var currentUserId = loggedInUser.FindFirstValue(ClaimTypes.NameIdentifier);

                if (currentUserId is null)
                    return TypedResults.Unauthorized();

                var cmd = new GetWebsitesCommand(currentUserId);

                var result = await bus.InvokeAsync<List<GetWebsitesResponse>>(cmd, ct);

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


                return TypedResults.Ok("Website successfully deleted.");
            });

            group.MapGet(
                "/summary",
                async Task<Results<Ok<List<GetUserWebsiteSummaryResponse>>, NotFound>>
                (
                    ClaimsPrincipal user,
                    IMessageBus bus,
                    CancellationToken ct
                ) =>
                {
                    var userId = user.FindFirstValue(ClaimTypes.NameIdentifier)
                        ?? throw new InvalidOperationException("User ID claim not found");
                    var result = await bus.InvokeAsync<List<GetUserWebsiteSummaryResponse>>(new GetUserWebsiteSummaryCommand(userId), ct);

                    return result is null
                        ? TypedResults.NotFound()
                        : TypedResults.Ok(result);
                }
            ).RequireAuthorization();
        }
    }
}

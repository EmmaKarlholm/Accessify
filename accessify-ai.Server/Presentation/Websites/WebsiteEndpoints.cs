using System.Security.Claims;
using accessify_ai.Server.Domain.Commands.WebsiteCommands;
using accessify_ai.Server.Domain.DTOs.WebsiteDtos;
using FluentValidation;
using Microsoft.AspNetCore.Http.HttpResults;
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
        }
    }
}

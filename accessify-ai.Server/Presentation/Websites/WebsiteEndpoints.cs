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
            var group = app.MapGroup("/api/websites").WithTags("Websites");

            group.MapPost(
                "/",
                async Task<Results<ValidationProblem, Conflict<string>, Created<CreateWebsiteResponse>>>
                    (
                        CreateWebsiteRequest req,
                        IMessageBus bus,
                        IValidator<CreateWebsiteCommand> validator,
                        ClaimsPrincipal loggedInUser,
                        CancellationToken ct
                    ) =>
                {
                    var currentUserId = loggedInUser.FindFirstValue(ClaimTypes.NameIdentifier);

                    var newWebsite = new CreateWebsiteCommand
                    (
                        req.Title,
                        req.BaseURL,
                        currentUserId!
                    );

                    var validationResult = await validator.ValidateAsync(newWebsite, ct);

                    if (!validationResult.IsValid)
                    {
                        return TypedResults.ValidationProblem(validationResult.ToDictionary());
                    }

                    var result = await bus.InvokeAsync<CreateWebsiteResponse?>(newWebsite, ct);

                    if (result == null)
                    {
                        return TypedResults.Conflict("This website has already been added to your dashboard.");
                    }

                    return TypedResults.Created($"/api/users/websites/{result.siteId}", result);
                }).RequireAuthorization();

            group.MapGet("/", async (
                IMessageBus bus,
                ClaimsPrincipal loggedInUser,
                CancellationToken ct
            ) =>
            {
                var currentUserId = loggedInUser.FindFirstValue(ClaimTypes.NameIdentifier);

                var cmd = new GetWebsitesCommand(currentUserId!);

                var result = await bus.InvokeAsync<List<GetWebsitesResponse>>(cmd, ct);

                return Results.Ok(result);
            });
        }
    }
}

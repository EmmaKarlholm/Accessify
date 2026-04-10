using System.Security.Claims;
using accessify_ai.Server.Domain.Commands.UserCommands;
using accessify_ai.Server.Domain.DTOs.UserDtos;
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
                "/websites",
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

            group.MapGet("/me", (ClaimsPrincipal user) =>
            {
                return Results.Ok();
            }).RequireAuthorization();
        }
    }
}

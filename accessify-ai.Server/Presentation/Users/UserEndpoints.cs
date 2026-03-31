using accessify_ai.Server.Business.Handlers;
using Wolverine;

namespace accessify_ai.Server.Presentation.Users
{
    public static class UserEndpoints
    {
        public static void MapUserEndpoints(this IEndpointRouteBuilder app)
        {
            var group = app.MapGroup("/api/users").WithTags("Users");

            group.MapPost("/", async (CreateUserCommand cmd, IMessageBus bus, CancellationToken ct) =>
            {
                var result = await bus.InvokeAsync<CreateUserResult>(cmd, ct);

                if (result.DuplicateError != null)
                {
                    return Results.Conflict(result.DuplicateError);
                }

                if (result.SignInResult == null || !result.SignInResult.Succeeded)
                {
                    return Results.BadRequest("Failed to create user.");
                }

                return Results.Created($"/api/users/{result.userId}", result.SignInResult);
            });

            group.MapPost("/login", async (LoginRequest request, IAuthService authService) => {
                var result = await authService.LoginAsync(request);

                if (!result.Success)
                    return Results.BadRequest(result.Message);

                return Results.Ok(result);
            });
        }
    }
}

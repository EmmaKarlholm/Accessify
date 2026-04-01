using accessify_ai.Server.Domain.Commands.UserCommands;
using accessify_ai.Server.Domain.DTOs.UserDtos;
using accessify_ai.Server.Presentation.Validators;
using FluentValidation;
using Wolverine;

namespace accessify_ai.Server.Presentation.Users
{
    public static class UserEndpoints
    {
        public static void MapUserEndpoints(this IEndpointRouteBuilder app)
        {
            var group = app.MapGroup("/api/users").WithTags("Users");

            group.MapPost("/", async (CreateUserRequest req, IValidator<CreateUserRequest> validator, IMessageBus bus, CancellationToken ct) =>
            {
                var validationResult = await validator.ValidateAsync(req, ct);

                if (!validationResult.IsValid)
                {
                    // Displays errors complying with RFC 7807 standard
                    return Results.ValidationProblem(validationResult.ToDictionary());
                }
                
                var cmd = new CreateUserCommand 
                (
                    req.username,
                    req.name,
                    req.email,
                    req.password
                );

                var result = await bus.InvokeAsync<CreateUserResult>(cmd, ct);

                if (result.IdentityErrors != null && result.IdentityErrors.Count > 0)
                    return Results.Conflict(result.IdentityErrors);

                if (result.SignInResult == null || !result.SignInResult.Succeeded)
                    return Results.BadRequest("User sign-in failed");

                if (result.UserResponse == null)
                    return Results.BadRequest("User response is null");


                return Results.Created($"/api/users/{result.UserResponse.id}", result.UserResponse);
            });

            group.MapPost("/login", async (/*LoginRequest request, IAuthService authService*/) => {
                //var result = await authService.LoginAsync(request);

                //if (!result.Success)
                //    return Results.BadRequest(result.Message);

                //return Results.Ok(result);
            });
        }
    }
}

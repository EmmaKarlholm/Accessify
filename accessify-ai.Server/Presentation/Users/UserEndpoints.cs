using accessify_ai.Server.Domain.Commands.UserCommands;
using accessify_ai.Server.Domain.DTOs.UserDtos;
using FluentValidation;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Identity;
using Wolverine;

namespace accessify_ai.Server.Presentation.Users
{
    public static class UserEndpoints
    {
        public static void MapUserEndpoints(this IEndpointRouteBuilder app)
        {
            var group = app.MapGroup("/api/users").WithTags("Users");

            group.MapPost("/", async Task<Results<ValidationProblem, Conflict<List<IdentityError>>, BadRequest<string>, Created<CreateUserResponse>>>
            (CreateUserRequest req, IValidator<CreateUserRequest> validator, IMessageBus bus, CancellationToken ct) =>
            {
                var validationResult = await validator.ValidateAsync(req, ct);

                if (!validationResult.IsValid)
                {
                    return TypedResults.ValidationProblem(validationResult.ToDictionary());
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
                    return TypedResults.Conflict(result.IdentityErrors);

                if (result.SignInResult == null || !result.SignInResult.Succeeded)
                    return TypedResults.BadRequest("User sign-in failed");

                if (result.UserResponse == null)
                    return TypedResults.BadRequest("User response is null");


                return TypedResults.Created($"/api/users/{result.UserResponse.id}", result.UserResponse);
            });

            group.MapPost("/login", async (LoginUserRequest request, IValidator<LoginUserRequest> validator, IMessageBus bus, CancellationToken ct) =>
            {
                var validationResult = await validator.ValidateAsync(request, ct);

                if (!validationResult.IsValid)
                {
                    return Results.ValidationProblem(validationResult.ToDictionary());
                }

                var cmd = new LoginUserCommand
                (
                    request.email,
                    request.username,
                    request.password
                );


                var result = await bus.InvokeAsync<SignInResult>(cmd, ct);

                if (result.IsLockedOut)
                {
                    return Results.Unauthorized();
                }

                if (result.RequiresTwoFactor)
                {
                    return Results.StatusCode(412);
                }

                if (!result.Succeeded)
                {
                    return Results.Unauthorized();
                }

                if (result.Succeeded)
                {
                    return Results.Ok();
                }

                return Results.BadRequest("Unknown error.");
            });
        }
    }
}

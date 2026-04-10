using accessify_ai.Server.Domain.Commands.EmailCommands;
using accessify_ai.Server.Domain.Commands.UserCommands;
using accessify_ai.Server.Domain.DTOs.EmailDtos;
using accessify_ai.Server.Domain.DTOs.UserDtos;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Domain.ValueObjects;
using FluentValidation;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.WebUtilities;
using System.Text;
using Wolverine;

namespace accessify_ai.Server.Presentation.Users
{
    public static class UserEndpoints
    {
        public static void MapUserEndpoints(this IEndpointRouteBuilder app)
        {
            var group = app.MapGroup("/api/users").WithTags("Users");

            group.MapPost(
                "/",
                async Task<Results<ValidationProblem, Conflict<List<IdentityError>>, BadRequest<string>, Created<UserDTO>>>
                (
                    CreateUserRequest req,
                    IValidator<CreateUserRequest> validator,
                    IMessageBus bus,
                    CancellationToken ct
                ) =>
                {
                    var validationResult = await validator.ValidateAsync(req, ct);

                    if (!validationResult.IsValid)
                    {
                        return TypedResults.ValidationProblem(validationResult.ToDictionary());
                    }

                    var cmd = new CreateUserCommand(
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

                    if (!string.IsNullOrEmpty(result.Token))
                    {
                        var welcomeMail = new SendEmailCommand
                        (                            
                            new Email(result.UserResponse.email, "", ""),
                            result.UserResponse.id,
                            result.Token,
                            isWelcomeEmail: true
                        );

                        await bus.PublishAsync(welcomeMail);
                    }
                    
                    return TypedResults.Created(
                        $"/api/users/{result.UserResponse.id}",
                        result.UserResponse
                    );
                }
            );

            group.MapPost(
                "/login",
                async Task<
                    Results<ValidationProblem, UnauthorizedHttpResult, StatusCodeHttpResult, BadRequest<string>, Ok<LoginUserResult>>>
                    (
                        LoginUserRequest request,
                        IValidator<LoginUserRequest> validator,
                        IMessageBus bus,
                        CancellationToken ct
                    ) =>
                {
                    var validationResult = await validator.ValidateAsync(request, ct);

                    if (!validationResult.IsValid)
                    {
                        return TypedResults.ValidationProblem(validationResult.ToDictionary());
                    }

                    var cmd = new LoginUserCommand(
                        request.username,
                        request.password
                    );

                    var result = await bus.InvokeAsync<LoginUserResult>(cmd, ct);

                    if (result.SignInResult?.Succeeded != true)
                    {
                        return TypedResults.Unauthorized();
                    }

                    return TypedResults.Ok(result);
                }
            );

            group.MapPost(
                "/verify-email",
                async Task
                    <Results<Ok<string>, BadRequest<string>>>
                    (
                        ConfirmEmailRequest request,
                        UserManager<User> userManager
                    ) =>
                {
                    var user = await userManager.FindByIdAsync(request.userId);
                    if (user == null)
                    {
                        return TypedResults.BadRequest("User not found");
                    }

                    try
                    {
                        byte[] decodedToken = WebEncoders.Base64UrlDecode(request.token);
                        string utf8Token = Encoding.UTF8.GetString(decodedToken);

                        var verification = await userManager.ConfirmEmailAsync(user, utf8Token);
                        if (verification.Succeeded)
                        {
                            return TypedResults.Ok("Email verified successfully");
                        }
                    }
                    catch (FormatException)
                    {
                        return TypedResults.BadRequest("The supplied token was invalid");
                    }

                    return TypedResults.BadRequest("The supplied token was invalid");
                }
            );
        }
    }
}

using accessify_ai.Server.Domain.Commands.EmailCommands;
using System.Security.Claims;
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
        private sealed class LoginEndpoint;
        public static void MapUserEndpoints(this IEndpointRouteBuilder app)
        {
            var group = app.MapGroup("/api/users").WithTags("Users");

            group.MapPost(
                "/",
                async Task<Results<ValidationProblem, Conflict<List<IdentityError>>, BadRequest<string>, Created<UserResponse>>>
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
                        $"/api/users/{result.UserResponse.Id}",
                        result.UserResponse
                    );
                }
            );

            group.MapPost(
                "/login",
                async Task<
                    Results<ValidationProblem, UnauthorizedHttpResult, StatusCodeHttpResult, BadRequest<string>, Ok<UserResponse>>>
                    (
                        LoginUserRequest request,
                        IValidator<LoginUserRequest> validator,
                        IMessageBus bus,
                        ILogger<LoginEndpoint> logger,
                        CancellationToken ct
                    ) =>
                {
                    var validationResult = await validator.ValidateAsync(request, ct);

                    if (!validationResult.IsValid)
                    {
                        logger.LogWarning("Login validation failed for {Username}", request.username ?? "missing username");
                        return TypedResults.ValidationProblem(validationResult.ToDictionary());
                    }

                    var cmd = new LoginUserCommand(
                        request.username,
                        request.password
                    );

                    var result = await bus.InvokeAsync<LoginUserResult>(cmd, ct);

                    if (result.SignInResult?.Succeeded != true)
                    {
                        logger.LogWarning("Unauthorized login attempt for {Username}", cmd.username);
                        return TypedResults.Unauthorized();
                    }

                    logger.LogInformation("User {Username} logged in successfully", cmd.username);
                    return TypedResults.Ok(result.UserResponse);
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

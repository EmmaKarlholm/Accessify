using accessify_ai.Server.Domain.Commands.DeleteAccountConfirmationCommands;
using accessify_ai.Server.Domain.Commands.EmailCommands;
using accessify_ai.Server.Domain.Commands.UserCommands;
using accessify_ai.Server.Domain.DTOs.EmailDtos;
using accessify_ai.Server.Domain.DTOs.UserDtos;
using accessify_ai.Server.Domain.DTOs.UserDtos.DeleteAccountConfirmationDtos;
using accessify_ai.Server.Domain.DTOs.UserDtos.DeleteAccountRequestDtos;
using accessify_ai.Server.Presentation.Validators.Extensions;
using FluentValidation;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Identity;
using System.Security.Claims;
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

                    var verifyEmailCommand = new VerifyEmailCommand
                    (
                        result.UserResponse.Id
                    );

                    await bus.PublishAsync(verifyEmailCommand);

                    return TypedResults.Created(
                        $"/api/users/{result.UserResponse.Id}",
                        result.UserResponse
                    );
                }
            );

            group.MapPost(
                "/login",
                async Task<Results<ValidationProblem, UnauthorizedHttpResult, StatusCodeHttpResult, BadRequest<string>, Ok<UserResponse>>>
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
                async Task<Results<Ok<string>, BadRequest<string>>>
                    (
                        ConfirmEmailRequest request,
                        IMessageBus bus
                    ) =>
                {
                    var cmd = new ReceiveEmailVerificationCommand(
                        request.UserId,
                        request.Token
                    );

                    var verificationResult = await bus.InvokeAsync<bool>(cmd);

                    if (!verificationResult)
                    {
                        return TypedResults.BadRequest("The supplied token was invalid");
                    }

                    return TypedResults.Ok("Email verified successfully");
                }
            );

            group.MapGet("/me", async Task<Ok> (ClaimsPrincipal user) =>
            {
                return TypedResults.Ok();
            }).RequireAuthorization();

            group.MapPost("/forgot-password", async Task<Results<ValidationProblem, Accepted>> (ForgotPasswordRequest req, IMessageBus bus, IValidator<ForgotPasswordRequest> validator, CancellationToken ct) =>
            {
                var validationResult = await validator.ValidateAsync(req, ct);

                if (!validationResult.IsValid)
                {
                    return TypedResults.ValidationProblem(validationResult.ToDictionary());
                }

                var resetPassword = new ForgotPasswordCommand
                   (
                        req.Email
                   );

                await bus.SendAsync(resetPassword);

                return TypedResults.Accepted("If an account with that email exists, a password reset link has been sent.");
            });

            group.MapPost("/reset-password", async Task<Results<ValidationProblem, BadRequest<string>, Ok<ResetPasswordResult>>> (ResetPasswordRequest req, IMessageBus bus, IValidator<ResetPasswordRequest> validator, CancellationToken ct) =>
            {
                var validationResult = await validator.ValidateAsync(req, ct);

                if (!validationResult.IsValid)
                {
                    return TypedResults.ValidationProblem(validationResult.ToDictionary());
                }

                var resetPassword = new ResetPasswordCommand
                (
                    req.UserId,
                    req.NewPassword,
                    req.PasswordResetToken
                );

                var result = await bus.InvokeAsync<ResetPasswordResult>(resetPassword, ct);

                if (!result.WasSuccessful)
                {
                    return TypedResults.BadRequest("You have already used this password reset link before. Please request a new one.");
                }

                return TypedResults.Ok(result);
            });

            group.MapGet("/reset-password/email", async Task<Results<Ok<ResetPasswordEmailResult>, BadRequest<string>>>
            (
                [AsParameters] ResetPasswordEmailRequest req,
                IMessageBus bus,
                CancellationToken ct
            ) =>
            {
                var cmd = new ResetPasswordEmailCommand(req.UserId, req.Token);
                var result = await bus.InvokeAsync<ResetPasswordEmailResult>(cmd, ct);

                if (!result.WasSuccessful)
                    return TypedResults.BadRequest("Invalid or expired reset link.");

                return TypedResults.Ok(result);
            });

            group.MapPatch("/email", async Task<Results<Ok<UpdateUserResponse>, UnauthorizedHttpResult, ValidationProblem, BadRequest<UpdateUserResponse>>>
            (
                UpdateUserEmailRequest req,
                ClaimsPrincipal loggedInUser,
                IMessageBus bus,
                CancellationToken ct
            ) =>
            {
                var currentUserId = loggedInUser.FindFirstValue(ClaimTypes.NameIdentifier);

                if (currentUserId is null)
                    return TypedResults.Unauthorized();

                // Validate that the new email is not empty and correct format
                var validator = new InlineValidator<UpdateUserEmailRequest>();
                validator.RuleFor(x => x.Email)
                    .NotEmpty().WithMessage("Email is required")
                    .EmailAddress().WithMessage("Enter a valid e-mail")
                    .MaximumLength(254).WithMessage("Email must be at most 254 characters");

                var validationResult = await validator.ValidateAsync(req, ct);

                if (!validationResult.IsValid)
                    return TypedResults.ValidationProblem(validationResult.ToDictionary());

                var cmd = new UpdateUserEmailCommand(currentUserId, req.Email);
                var result = await bus.InvokeAsync<UpdateUserResponse>(cmd, ct);

                if (!result.Succeeded && result.IdentityErrors is null)
                    return TypedResults.Unauthorized();

                if (!result.Succeeded)
                    return TypedResults.BadRequest(result);

                return TypedResults.Ok(result);
            });

            group.MapPatch("/username", async Task<Results<Ok<UpdateUserResponse>, UnauthorizedHttpResult, ValidationProblem, BadRequest<UpdateUserResponse>>>
            (
                UpdateUserUsernameRequest req,
                ClaimsPrincipal loggedInUser,
                IMessageBus bus,
                CancellationToken ct) =>
            {
                var currentUserId = loggedInUser.FindFirstValue(ClaimTypes.NameIdentifier);

                if (currentUserId is null)
                    return TypedResults.Unauthorized();

                // Validate that the new username is not empty and correct format
                var validator = new InlineValidator<UpdateUserUsernameRequest>();
                validator.RuleFor(x => x.Username)
                    .NotEmpty().WithMessage("Username is required")
                    .Length(3, 50).WithMessage("Username must be between 3 and 50 characters");
                var validationResult = await validator.ValidateAsync(req, ct);

                if (!validationResult.IsValid)
                    return TypedResults.ValidationProblem(validationResult.ToDictionary());

                var cmd = new UpdateUserUsernameCommand(currentUserId, req.Username);
                var result = await bus.InvokeAsync<UpdateUserResponse>(cmd, ct);

                if (!result.Succeeded && result.IdentityErrors is null)
                    return TypedResults.Unauthorized();

                if (!result.Succeeded)
                    return TypedResults.BadRequest(result);

                return TypedResults.Ok(result);
            });

            group.MapPatch("/password", async Task<Results<Ok<UpdateUserResponse>, UnauthorizedHttpResult, ValidationProblem, BadRequest<UpdateUserResponse>>>
            (
                UpdateUserPasswordRequest req,
                ClaimsPrincipal loggedInUser,
                IMessageBus bus,
                CancellationToken ct) =>
            {
                var currentUserId = loggedInUser.FindFirstValue(ClaimTypes.NameIdentifier);

                if (currentUserId is null)
                    return TypedResults.Unauthorized();

                // Validate that the new & current password is not empty and correct format
                var validator = new InlineValidator<UpdateUserPasswordRequest>();
                validator.RuleFor(u => u.CurrentPassword)
                    .NotEmpty().WithMessage("Current password is required");
                validator.RuleFor(u => u.NewPassword)
                    .ApplyNewPasswordRules();
                var validationResult = await validator.ValidateAsync(req, ct);

                if (!validationResult.IsValid)
                    return TypedResults.ValidationProblem(validationResult.ToDictionary());

                var cmd = new UpdateUserPasswordCommand(currentUserId, req.CurrentPassword, req.NewPassword);
                var result = await bus.InvokeAsync<UpdateUserResponse>(cmd, ct);

                if (!result.Succeeded && result.IdentityErrors is null)
                    return TypedResults.Unauthorized();

                if (!result.Succeeded)
                    return TypedResults.BadRequest(result);

                return TypedResults.Ok(result);
            });

            group.MapPatch("/fullname", async Task<Results<Ok<UpdateUserFullnameResponse>, UnauthorizedHttpResult, ValidationProblem, BadRequest<UpdateUserFullnameResponse>>>
            (
                UpdateUserFullnameRequest req,
                ClaimsPrincipal loggedInUser,
                IMessageBus bus,
                CancellationToken ct) =>
            {
                var currentUserId = loggedInUser.FindFirstValue(ClaimTypes.NameIdentifier);

                if (currentUserId is null)
                    return TypedResults.Unauthorized();

                // Validate that the fullname is not empty and correct format
                var validator = new InlineValidator<UpdateUserFullnameRequest>();
                validator.RuleFor(u => u.Fullname)
                    .NotEmpty().WithMessage("Full name is required")
                    .Length(1, 100).WithMessage("Name must be between 1 and 100 characters");

                var validationResult = await validator.ValidateAsync(req, ct);

                if (!validationResult.IsValid)
                    return TypedResults.ValidationProblem(validationResult.ToDictionary());

                var cmd = new UpdateUserFullnameCommand(currentUserId, req.Fullname);
                var result = await bus.InvokeAsync<UpdateUserFullnameResponse>(cmd, ct);

                if (!result.Succeeded)
                    return TypedResults.BadRequest(result);

                return TypedResults.Ok(result);
            });


            group.MapPost("/request-user-deletion", async Task<Results<ValidationProblem, UnauthorizedHttpResult, BadRequest<string>, Ok<string>>>
            (
                ClaimsPrincipal currentUser,
                DeleteUserRequest request,
                IMessageBus bus,
                IValidator<DeleteUserRequest> validator,
                CancellationToken ct
            ) =>
            {
                var currentUserId = currentUser.FindFirstValue(ClaimTypes.NameIdentifier);

                if (currentUserId is null)
                {
                    return TypedResults.Unauthorized();
                }

                var validationResult = await validator.ValidateAsync(request, ct);

                if (!validationResult.IsValid)
                {
                    return TypedResults.ValidationProblem(validationResult.ToDictionary());
                }

                var cmd = new DeleteUserCommand(currentUserId, request.password);

                var result = await bus.InvokeAsync<bool>(cmd, ct);

                if (!result)
                {
                    return TypedResults.BadRequest("Account deletion request could not be processed.");
                }

                return TypedResults.Ok("A deletion confirmation email has been sent.");
            }).RequireAuthorization();


            group.MapDelete("/confirm", async Task<Results<Ok<string>, ValidationProblem, BadRequest<string>>>
        (
            [AsParameters] DeleteAccountConfirmRequest req, // Necessary let ASP.NET know to look for userId and Token in the query string, since DELETE does not have a body.
            IValidator<DeleteAccountConfirmRequest> validator,
            IMessageBus bus,
            CancellationToken ct
        ) =>
        {
            var validationResult = await validator.ValidateAsync(req, ct);

            if (!validationResult.IsValid)
            {
                return TypedResults.ValidationProblem(validationResult.ToDictionary());
            }

            var cmd = new DeleteAccountConfirmCommand(req.UserId, req.Token);
            var result = await bus.InvokeAsync<bool>(cmd, ct);

            if (!result)
            {
                return TypedResults.BadRequest("Account deletion failed. The link may be invalid or expired.");
            }

            return TypedResults.Ok("Account successfully deleted.");
        });
        }
    }
}

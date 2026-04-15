using accessify_ai.Server.Domain.Commands.UserCommands;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Infrastructure.Data.Interfaces;
using Infrastructure.Data.Helpers;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.WebUtilities;
using System.Text;

namespace accessify_ai.Server.Business.Handlers.UserHandlers
{
    public class DeleteUserRequestHandler
    {
        public static async Task<bool> HandleAsync
        (
            DeleteUserCommand cmd,
            UserManager<User> userManager,
            IEmailService emailService,
            IConfiguration config,
            ILogger<DeleteUserRequestHandler> logger
        )
        {
            var user = await userManager.FindByIdAsync(cmd.userId);

            if (user is null)
            {
                logger.LogWarning("Getting user {UserId} failed in DeleteUserRequestHandler.HandleAsync", cmd.userId);
                return false;
            }

            bool passwordMatch = await userManager.CheckPasswordAsync(user, cmd.password);
            if (!passwordMatch)
            {
                logger.LogWarning("User {Id} failed password verification for deletion", user.Id);
                return false;
            }

            string? frontendBaseURL = config["FRONTEND_URL"] ?? config["PROXY_HTTPS"];

            if (frontendBaseURL == null)
            {
                logger.LogError("FRONTEND_URL / PROXY_HTTPS was null in DeleteUserRequestHandler.HandleAsync");
                return false;
            }

            var userToken = await userManager.GenerateUserTokenAsync(user, TokenOptions.DefaultProvider, "DeleteAccount");
            string base64Token = WebEncoders.Base64UrlEncode(Encoding.UTF8.GetBytes(userToken));
            string deleteEndpoint = $"{frontendBaseURL}/auth/delete-confirm";
            string passwordResetURL = $"{frontendBaseURL}/reset-password";
            string linkDestination = QueryHelpers.AddQueryString(deleteEndpoint,
            [
                new KeyValuePair<string, string?>("Token", base64Token),
                new KeyValuePair<string, string?>("UserId", user.Id)
            ]);
            logger.LogDebug("Delete user request generated for user {UserId}", user.Id);

            // Prepare email
            string subject = "Deletion of your Accessify-AI account";
            string title = $"Deletion of {user.FullName}'s account";
            string paragraph = $"Hello {user.FullName}, we received a request to delete your account and all of your data from our database. Please click the link below to destroy all of your data:";
            string linkText = "Confirm Deletion";
            string paragraph2 = "Did you not request this account deletion? Please change your password to protect your account.";
            string linkText2 = "Change Password";

            // Send email to user with deletion token
            await emailService.SendEmailAsync(new Email(
                user,
                subject,
                new TwoLinkEmailTemplate(
                    title,
                    paragraph,
                    linkText,
                    new Uri(linkDestination),
                    paragraph2,
                    linkText2,
                    new Uri(passwordResetURL)
                )
            ));

            return true;
        }
    }
}
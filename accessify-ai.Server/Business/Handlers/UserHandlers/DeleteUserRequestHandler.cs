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
        public static async Task HandleAsync
        (
            DeleteUserCommand cmd,
            UserManager<User> userManager,
            IEmailService emailService,
            IConfiguration config,
            ILogger<DeleteUserRequestHandler> logger
        )
        {
            var user = await userManager.GetUserAsync(cmd.User);

            if (user == null)
            {
                logger.LogWarning("Getting user {User} failed in DeleteUserRequestHandler.HandleAsync", cmd.User?.ToString());
                return;
            }

            bool foundErrorPastFrontend = false;

            if (string.IsNullOrEmpty(cmd.PasswordFirstString))
            {
                logger.LogError("User {id} sent null or empty PasswordFirstString past frontend in DeleteUserRequestHandler.HandleAsync", user?.Id);
                foundErrorPastFrontend = true;
            }

            if (string.IsNullOrEmpty(cmd.PasswordSecondString))
            {
                logger.LogError("User {id} sent null or empty PasswordSecondString past frontend in DeleteUserRequestHandler.HandleAsync", user?.Id);
                foundErrorPastFrontend = true;
            }

            if (cmd.PasswordFirstString != cmd.PasswordSecondString)
            {
                logger.LogError("User {id} sent unmatching passwords past frontend in DeleteUserRequestHandler.HandleAsync", user?.Id);
                foundErrorPastFrontend = true;
            }

            if (foundErrorPastFrontend)
            {
                return;
            }

            bool passwordMatch = await userManager.CheckPasswordAsync(user!, cmd.PasswordFirstString!);
            if (!passwordMatch)
            {
                logger.LogWarning("User {Id} failed password verification for deletion", user!.Id);
                return;
            }

            string? frontendBaseURL = config["PROXY_HTTPS"];

            if (frontendBaseURL == null)
            {
                logger.LogError("frontendURL / PROXY_HTTPS was null in DeleteUserRequestHandler.HandleAsync");
                return;
            }

            var userToken = await userManager.GenerateUserTokenAsync(user!, TokenOptions.DefaultProvider, "DeleteAccount");
            string base64Token = WebEncoders.Base64UrlEncode(Encoding.UTF8.GetBytes(userToken));
            string deleteEndpoint = $"{frontendBaseURL}/delete";
            string passwordResetURL = $"{frontendBaseURL}/reset-password";
            string linkDestination = QueryHelpers.AddQueryString(deleteEndpoint,
            [
                new KeyValuePair<string, string?>("token", base64Token),
                new KeyValuePair<string, string?>("userId", user!.Id)
            ]);
            logger.LogDebug("Delete user request token: {DeletionToken}", userToken);

            // Prepare email
            string subject = "Deletion of your Accessify-AI account";
            string title = $"Deletion of {user.FullName}'s account";
            string paragraph = $"Hello {user.FullName}, we received a request to delete your account and all of your data from out database. Please click the link below to destroy all of your data:";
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
        }
    }
}
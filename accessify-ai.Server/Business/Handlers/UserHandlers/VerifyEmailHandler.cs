using accessify_ai.Server.Domain.Commands.EmailCommands;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Infrastructure.Data.Interfaces;
using Infrastructure.Data.Helpers;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.WebUtilities;
using System.Text;

namespace accessify_ai.Server.Domain.Handlers
{
    public class VerifyEmailHandler
    {
        public static async Task HandleAsync
            (
                VerifyEmailCommand cmd,
                IEmailService emailService,
                UserManager<User> userManager,
                IConfiguration config,
                ILogger<VerifyEmailHandler> logger
            )
        {
            string? frontendBaseURL = config["PROXY_HTTPS"];
            User? user = await userManager.FindByIdAsync(cmd.UserId);

            if (user == null)
            {
                logger.LogError("User does not exist with the ID: {UserId}", cmd.UserId);
                return;
            }

            // Generate email verification token
            var token = await userManager.GenerateEmailConfirmationTokenAsync(user);

            if (frontendBaseURL == null)
            {
                logger.LogError("frontendURL / PROXY_HTTPS was null in VerifyEmailHandler.HandleAsync");
                return;
            }

            // Prepare email content
            string subject = "Please verify your Accessify-AI account";
            string title = $"Welcome to Accessify-AI!";
            string paragraph = $"Hello {user.FullName}, Please click the link below to finalise account creation:";
            string linkText = "Confirm Email";
            string base64Token = WebEncoders.Base64UrlEncode(Encoding.UTF8.GetBytes(token));
            string verifyEndpoint = $"{frontendBaseURL}/verify-email";
            string linkDestination = QueryHelpers.AddQueryString(verifyEndpoint,
            [
                new KeyValuePair<string, string?>("token", base64Token),
                new KeyValuePair<string, string?>("userId", cmd.UserId)
            ]);

            // Create email template and send email
            LinkEmailTemplate verifyEmailTemplate = new(title, paragraph, linkText, new Uri(linkDestination));
            Email email = new(user, subject, verifyEmailTemplate);

            await emailService.SendEmailAsync(email);
        }
    }
}
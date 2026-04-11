using System.Text;
using accessify_ai.Infrastructure.Data.Interfaces;
using accessify_ai.Infrastructure.Data.Repositories;
using accessify_ai.Server.Domain.Commands.UserCommands;
using accessify_ai.Server.Domain.DTOs.UserDtos;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Infrastructure.Data.Interfaces;
using Infrastructure.Data.Helpers;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.WebUtilities;

namespace accessify_ai.Server.Business.Handlers
{
    public class ForgotPasswordHandler
    {
        public static async Task HandleAsync(ForgotPasswordCommand cmd, UserManager<User> _userManager, IEmailService _emailService, ILogger<ForgotPasswordHandler> _logger, IConfiguration _config)
        {
            // Check so that the email is associated to a real user
            var user = await _userManager.FindByEmailAsync(cmd.Email);
            var url = _config["PROXY_HTTPS"];
            if (user == null)
            {
                return;
            }

            // Generate password reset token and link
            string token = await _userManager.GeneratePasswordResetTokenAsync(user);
            string base64Token = WebEncoders.Base64UrlEncode(Encoding.UTF8.GetBytes(token));
            string verifyEndpoint = $"{url}/reset-password";
            string linkDestination = QueryHelpers.AddQueryString(verifyEndpoint,
            [
                new KeyValuePair<string, string?>("token", base64Token),
                new KeyValuePair<string, string?>("userId", user.Id)
            ]);
            _logger.LogDebug("Forgot password token: {ForgotPasswordToken}", token);

            // Create email template
            string subject = "Reset your Accessify-AI password";
            string title = $"Password Reset Request";
            string paragraph = $"Hello {user.FullName}, We received a request to reset your Accessify password. Please click the link below to reset your password:";
            string linkText = "Reset Password";

            // Send email to user with reset token
            await _emailService.SendEmailAsync(new Email(
                user,
                subject,
                new LinkEmailTemplate(
                    title,
                    paragraph,
                    linkText,
                    new Uri(linkDestination)
                )
            ));
        }
    }
}

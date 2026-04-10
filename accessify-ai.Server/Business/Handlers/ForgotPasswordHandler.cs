using accessify_ai.Infrastructure.Data.Interfaces;
using accessify_ai.Infrastructure.Data.Repositories;
using accessify_ai.Server.Domain.Commands.UserCommands;
using accessify_ai.Server.Domain.DTOs.UserDtos;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Infrastructure.Data.Interfaces;
using Microsoft.AspNetCore.Identity;

namespace accessify_ai.Server.Business.Handlers
{
    public static class ForgotPasswordHandler
    {
        public static async Task HandleAsync(ForgotPasswordCommand cmd, IUserRepository _userRepository, UserManager<User> _userManager, IEmailService _emailService, ILogger _logger, IConfiguration _config)
        {
            // Check so that the email is associated to a real user
            var user = await _userRepository.GetUserByEmail(cmd.Email);
            if (user == null)
            {
                return;
            }

            var url = _config[""];

            string resetToken = await _userManager.GeneratePasswordResetTokenAsync(user);
            _logger.LogDebug("Forgot password token: {Forgot Password Token}", resetToken);

            // Send email to user with reset token
            await _emailService.SendEmailAsync(
                to: user.Email!,
                subject: "Password Reset Request",
                body: $"You have requested a password reset. Use the following token to reset your password: {resetToken}"
            );
        }
    }
}

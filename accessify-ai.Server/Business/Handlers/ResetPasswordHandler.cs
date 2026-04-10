using accessify_ai.Infrastructure.Data.Interfaces;
using accessify_ai.Server.Domain.Commands.UserCommands;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Domain.Utilities;
using accessify_ai.Server.Infrastructure.Data.Interfaces;
using Microsoft.AspNetCore.Identity;

namespace accessify_ai.Server.Business.Handlers
{
    public class ResetPasswordHandler
    {
        public async Task<bool> HandleAsync(ResetPasswordCommand cmd, IUserRepository _userRepository, ILogger<ResetPasswordHandler> logger, UserManager<User> _userManager, IEmailService _emailService, CancellationToken ct)
        {
            User? user = await _userManager.FindByIdAsync(cmd.UserId);

            if (user == null)
            {
                logger.LogError("User does not exist with the ID: {UserId}", cmd.UserId);
                return false;
            }

            if (!Base64Helper.TryBase64UrlDecode(cmd.ResetToken, out string cleanedToken))
            {
                logger.LogError("Failed to decode the token for user with ID: {UserId}", cmd.UserId);
                return false;
            }

            var verification = await _userManager.ResetPasswordAsync(user, cleanedToken, cmd.NewPassword);

            if (!verification.Succeeded)
            {
                var errors = string.Join("; ", verification.Errors.Select(e => e.Description));
                logger.LogError("Password reset failed for user with ID: {UserId}. Errors: {Errors}", cmd.UserId, errors);
                return false;
            }

            logger.LogInformation("Password successfully reset for user with ID: {UserId}", cmd.UserId);

            return true;
        }
    }
}

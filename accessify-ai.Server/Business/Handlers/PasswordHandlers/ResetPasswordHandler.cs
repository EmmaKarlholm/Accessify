using accessify_ai.Server.Domain.Commands.UserCommands;
using accessify_ai.Server.Domain.DTOs.UserDtos;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Domain.Utilities;
using Microsoft.AspNetCore.Identity;

namespace accessify_ai.Server.Business.Handlers
{
    public class ResetPasswordHandler
    {
        public async Task<ResetPasswordResult> HandleAsync(ResetPasswordCommand cmd, ILogger<ResetPasswordHandler> logger, UserManager<User> _userManager, CancellationToken ct)
        {
            User? user = await _userManager.FindByIdAsync(cmd.UserId);

            if (user == null)
            {
                logger.LogWarning("User does not exist with the ID: {UserId}", cmd.UserId);
                return new ResetPasswordResult(false, null);

            }

            if (!Base64Helper.TryBase64UrlDecode(cmd.ResetToken, out string cleanedToken))
            {
                logger.LogError("Failed to decode the token for user with ID: {UserId}", cmd.UserId);
                return new ResetPasswordResult(false, null);
            }

            var verification = await _userManager.ResetPasswordAsync(user, cleanedToken, cmd.NewPassword);

            if (!verification.Succeeded)
            {
                var errors = string.Join("; ", verification.Errors.Select(e => e.Description));
                logger.LogError("Password reset failed for user with ID: {UserId}. Errors: {Errors}", cmd.UserId, errors);
                return new ResetPasswordResult(false, null);
            }

            logger.LogInformation("Password successfully reset for user with ID: {UserId}", cmd.UserId);

            return new ResetPasswordResult(true, user.Email);
        }
    }
}

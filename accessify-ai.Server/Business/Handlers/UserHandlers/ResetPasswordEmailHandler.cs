using accessify_ai.Server.Domain.Commands.UserCommands;
using accessify_ai.Server.Domain.DTOs.UserDtos;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Domain.Utilities;
using Microsoft.AspNetCore.Identity;

namespace accessify_ai.Server.Business.Handlers
{
    public class GetResetPasswordEmailHandler
    {
        public async Task<ResetPasswordEmailResult> HandleAsync
        (
            ResetPasswordEmailCommand cmd,
            UserManager<User> userManager,
            ILogger<GetResetPasswordEmailHandler> logger)
        {
            var user = await userManager.FindByIdAsync(cmd.UserId);
            if (user is null)
            {
                logger.LogWarning("User could not be resolved in ResetPasswordEmailHandler: {UserId}", cmd.UserId);
                return new ResetPasswordEmailResult(false, null);
            }

            if (!Base64Helper.TryBase64UrlDecode(cmd.Token, out string cleanedToken))
            {
                logger.LogError("Token could not be decoded in ResetPasswordEmailHandler for: {UserId}", cmd.UserId);
                return new ResetPasswordEmailResult(false, null);
            }

            var isValid = await userManager.VerifyUserTokenAsync(
                user,
                userManager.Options.Tokens.PasswordResetTokenProvider,
                UserManager<User>.ResetPasswordTokenPurpose,
                cleanedToken
            );

            if (!isValid)
            {
                logger.LogWarning("Invalid token in ResetPasswordEmailHandler for: {UserId}", cmd.UserId);
                return new ResetPasswordEmailResult(false, null);
            }

            return new ResetPasswordEmailResult(true, user.Email);
        }
    }
}
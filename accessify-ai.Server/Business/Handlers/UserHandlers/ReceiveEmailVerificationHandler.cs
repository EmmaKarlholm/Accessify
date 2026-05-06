using accessify_ai.Server.Domain.Commands.EmailCommands;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Domain.Utilities;
using Microsoft.AspNetCore.Identity;

namespace accessify_ai.Server.Domain.Handlers
{
    public class ReceiveEmailVerificationHandler
    {
        public static async Task<bool> HandleAsync
            (
                ReceiveEmailVerificationCommand cmd,
                UserManager<User> userManager,
                ILogger<ReceiveEmailVerificationHandler> logger
            )
        {
            User? user = await userManager.FindByIdAsync(cmd.UserId);

            if (user == null)
            {
                logger.LogError("User does not exist with the ID: {UserId}", cmd.UserId);
                return false;
            }

            if (!Base64Helper.TryBase64UrlDecode(cmd.Token, out string cleanedToken))
            {
                logger.LogError("Failed to decode the token for user with ID: {UserId}", cmd.UserId);
                return false;
            }

            var verification = await userManager.ConfirmEmailAsync(user, cleanedToken);

            if (!verification.Succeeded)
            {
                var errors = string.Join("; ", verification.Errors.Select(e => e.Description));
                logger.LogError("Email verification failed for user with ID: {UserId}. Errors: {Errors}", cmd.UserId, errors);
                return false;
            }

            logger.LogInformation("Email successfully verified for user with ID: {UserId}", cmd.UserId);

            return true;
        }
    }
}
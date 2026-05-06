using accessify_ai.Server.Domain.Commands.DeleteAccountConfirmationCommands;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Domain.Utilities;
using Microsoft.AspNetCore.Identity;

namespace accessify_ai.Server.Domain.Handlers
{
    public static class DeleteAccountConfirmHandler
    {
        public static async Task<bool> HandleAsync(DeleteAccountConfirmCommand cmd, UserManager<User> userManager)
        {
            var user = await userManager.FindByIdAsync(cmd.UserId);
            if (user is null) return false;

            if (!Base64Helper.TryBase64UrlDecode(cmd.Token, out var decodedToken)) return false;

            var isTokenValid = await userManager.VerifyUserTokenAsync
            (
                user,
                TokenOptions.DefaultProvider,
                "DeleteAccount",
                decodedToken
            );

            if (!isTokenValid) return false;

            var result = await userManager.DeleteAsync(user);

            return result.Succeeded;
        }
    }
}
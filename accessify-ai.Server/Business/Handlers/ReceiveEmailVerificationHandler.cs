using accessify_ai.Infrastructure.Data.Interfaces;
using accessify_ai.Server.Domain.Commands.EmailCommands;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Infrastructure.Data.Interfaces;
using ImTools;
using Infrastructure.Data.Helpers;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.WebUtilities;
using Microsoft.Build.Framework;
using RabbitMQ.Client;
using System.Net;
using System.Text;

namespace accessify_ai.Server.Domain.Handlers;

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

        if (!TryBase64UrlDecode(cmd.Token, out string cleanedToken))
        {
            logger.LogError("Failed to decode the token for user with ID: {UserId}", cmd.UserId);
            return false;
        }

        var verification = await userManager.ConfirmEmailAsync(user, cleanedToken);

        if (!verification.Succeeded)
        {
            var errors = string.Join("; ", verification.Errors.Select(e => e.Description));
            logger.LogError("Email verification failed for user with ID: {UserId}. Errors: {@Errors}", cmd.UserId, errors);
            return false;
        }

        logger.LogInformation("Email successfully verified for user with ID: {UserId}", cmd.UserId);

        return true;
    }

    private static bool TryBase64UrlDecode(string token, out string result)
    {
        result = null!;

        if (string.IsNullOrWhiteSpace(token))
        {
            return false;
        }

        try
        {
            byte[] decodedBytes = WebEncoders.Base64UrlDecode(token);
            result = Encoding.UTF8.GetString(decodedBytes);
            return true;
        }
        catch (FormatException)
        {
            result = string.Empty;
            return false;
        }
    }
}
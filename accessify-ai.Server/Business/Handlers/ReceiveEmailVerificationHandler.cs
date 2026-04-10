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

        byte[] decodedToken = WebEncoders.Base64UrlDecode(cmd.Token);
        string utf8Token = Encoding.UTF8.GetString(decodedToken);

        var verification = await userManager.ConfirmEmailAsync(user, utf8Token);

        if (!verification.Succeeded)
        {
            logger.LogError("Email verification failed for user with ID: {UserId}. Errors: {Errors}", cmd.UserId, verification.Errors);
            return false;
        }

        logger.LogInformation("Email successfully verified for user with ID: {UserId}", cmd.UserId);

        return true;
    }
}
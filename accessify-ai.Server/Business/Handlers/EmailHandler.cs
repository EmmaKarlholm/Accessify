using accessify_ai.Server.Domain.Commands.EmailCommands;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Domain.ValueObjects;
using accessify_ai.Server.Infrastructure.Data.Interfaces;
using Microsoft.AspNetCore.WebUtilities;
using Microsoft.Build.Framework;
using System.Net;
using System.Text;

namespace accessify_ai.Server.Domain.Handlers;

public class EmailHandler
{
    public static async Task HandleAsync
        (
            SendEmailCommand cmd,
            IEmailService emailService,
            IConfiguration config,
            ILogger<EmailHandler> logger)
    {
        string? frontendBaseURL = config["PROXY_HTTPS"];

        if (frontendBaseURL == null)
        {
            logger.LogError("frontendURL / PROXY_HTTPS was null in EmailHandler.HandleAsync");
            return;
        }

        string canonicalSubject = cmd.email.subject;
        string canonicalBody = cmd.email.body;

        if (cmd.isWelcomeEmail == true)
        {
            if (!string.IsNullOrEmpty(cmd.token))
            {
                var parameters = new Dictionary<string, string?>
                {
                    { 
                        "userId", cmd.userId
                    },
                    { 
                        "token", WebEncoders.Base64UrlEncode(Encoding.UTF8.GetBytes(cmd.token))
                    }
                };

                string verifyEndpoint = $"{frontendBaseURL}/verify-email";
                string linkDestination = QueryHelpers.AddQueryString(verifyEndpoint, parameters);

                canonicalSubject = "Please verify your Accessify-AI account";
                canonicalBody = $@"
                    <h1>Welcome to Accessify-AI!</h1>
                    <p>Click the link below to finalise account creation:</p>
                    <a href='{linkDestination}'>Confirm Email</a>
                    <p>If that doesn't work for you, go to this address: {linkDestination}</p>"
                ;
            }
            else
            {
                logger.LogError("Token {cmd.token} was null in a Welcome Email in EmailHandler.HandleAsync", cmd.token);
                return;
            }
        }

        await emailService.SendEmailAsync
        (
            cmd.email.to,
            canonicalSubject,
            canonicalBody
        );
    }
}
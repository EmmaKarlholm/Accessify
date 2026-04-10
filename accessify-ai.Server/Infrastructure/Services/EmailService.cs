using accessify_ai.Server.Infrastructure.Data.Interfaces;
using Infrastructure.Data.Helpers;
using MailKit.Net.Smtp;
using Microsoft.Extensions.Configuration;
using MimeKit;

namespace accessify_ai.Server.Infrastructure.Services;

/// <summary>
/// Used for sending emails to users
/// </summary>
public class EmailService(IConfiguration config, ILogger<EmailService> logger) : IEmailService
{
    private ILogger<EmailService> _logger = logger;
    private IConfiguration _config = config;

    /// <summary>
    /// Sends an email to the user with the specified subject and template
    /// </summary>
    /// <param name="email">Email object used to structure your email</param>
    /// <returns></returns>
    public async Task SendEmailAsync(Email email)
    {
        string? uriString = _config["MAILPIT_URI"];
        if (String.IsNullOrEmpty(email.To.Email))
        {
            _logger.LogError("Recipient email was null or empty in SendEmailAsync");
            return;
        }

        if (uriString == null)
        {
            _logger.LogError("MAILPIT_URI was null in SendEmailAsync");
            return;
        }

        var uri = new Uri(uriString);

        var message = new MimeMessage();
        message.From
            .Add
            (
                new MailboxAddress("Accessify AI", "accessify-ai@example.com")
            );

        message.To
            .Add
            (
                new MailboxAddress("", email.To.Email)
            );

        message.Subject = email.Subject;

        message.Body =
            new TextPart("html")
            {
                Text = email.EmailTemplate.GetBody()
            };


        using var client = new SmtpClient();
        await client.ConnectAsync(uri.Host, uri.Port, MailKit.Security.SecureSocketOptions.None);
        await client.SendAsync(message);
        _logger.LogInformation("Mail was sent to {mail receiver}", email.To.Email);
        await client.DisconnectAsync(true);
    }
}
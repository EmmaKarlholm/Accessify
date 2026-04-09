using accessify_ai.Server.Infrastructure.Data.Interfaces;
using MailKit.Net.Smtp;
using Microsoft.Extensions.Configuration;
using MimeKit;

namespace accessify_ai.Server.Infrastructure.Services;

public class EmailService(IConfiguration config, ILogger<EmailService> logger) : IEmailService
{
    private ILogger<EmailService> _logger = logger;
    private IConfiguration _config = config;

    public async Task SendEmailAsync(string to, string subject, string body)
    {
        string? uriString = _config["MAILPIT_URI"];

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
                new MailboxAddress("", to)
            );

        message.Subject = subject;

        message.Body =
            new TextPart("html")
            {
                Text = body
            };


        using var client = new SmtpClient();
        await client.ConnectAsync(uri.Host, uri.Port, MailKit.Security.SecureSocketOptions.None);
        await client.SendAsync(message);
        _logger.LogInformation("Mail was sent to {mail receiver}", to);
        await client.DisconnectAsync(true);
    }
}
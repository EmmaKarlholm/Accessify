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
        var connectionString = config.GetConnectionString("mailpit");
        if (string.IsNullOrEmpty(connectionString))
        {
            throw new Exception("Failed to get connectionString in SendEmailAsync");
            // TODO: Perhaps not throw over this, but log it harshly
        }

        if (connectionString.StartsWith("Endpoint="))
        {
            connectionString = connectionString.Substring("Endpoint=".Length);
        }

        var uri = new Uri(connectionString);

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
        await client.DisconnectAsync(true);
    }
}
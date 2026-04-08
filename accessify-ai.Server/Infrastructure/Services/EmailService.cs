using accessify_ai.Server.Infrastructure.Data.Interfaces;
using MailKit.Net.Smtp;
using Microsoft.Extensions.Configuration;
using MimeKit;

namespace accessify_ai.Server.Infrastructure.Services;

public class EmailService(IConfiguration config) : IEmailService
{
    public async Task SendEmailAsync(string to, string subject, string body)
    {
        var connectionString = config.GetConnectionString("mailpit");
        if (string.IsNullOrEmpty(connectionString))
        {
            throw new Exception("Failed to get connectionString in SendEmailAsync");
        }

        var uri = new Uri(connectionString);

        var message = new MimeMessage();
        message.From
            .Add
            (
                new MailboxAddress("MailboxAddressFirstString", "originEmail@example.com")
                // TODO: Figure out how this presents and works during testing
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
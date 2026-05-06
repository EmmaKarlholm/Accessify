using accessify_ai.Server.Infrastructure.Data.Interfaces;
using Infrastructure.Data.Helpers;
using MailKit.Net.Smtp;
using MailKit.Security;
using MimeKit;

namespace accessify_ai.Server.Infrastructure.Services
{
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
            if (String.IsNullOrEmpty(email.To.Email))
            {
                _logger.LogError("Recipient email was null or empty in SendEmailAsync");
                throw new InvalidOperationException("Recipient email was missing.");
            }

            string? uriString = _config["SMTP_URI"] ?? _config["MAILPIT_URI"];
            if (string.IsNullOrWhiteSpace(uriString))
            {
                _logger.LogError("SMTP_URI / MAILPIT_URI was null in SendEmailAsync");
                throw new InvalidOperationException("Email transport was not configured.");
            }

            var uri = new Uri(uriString);
            var fromAddress = _config["SMTP_FROM_ADDRESS"]
                ?? _config["EMAIL_FROM_ADDRESS"]
                ?? "no-reply@accessify-ai.com";
            var fromName = _config["SMTP_FROM_NAME"]
                ?? _config["EMAIL_FROM_NAME"]
                ?? "Accessify AI";

            var message = new MimeMessage();
            message.From
                .Add
                (
                    new MailboxAddress(fromName, fromAddress)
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

            SecureSocketOptions socketOptions = DetermineSecureSocketOptions(uri);


            using var client = new SmtpClient();

            try
            {
                await client.ConnectAsync(uri.Host, uri.Port, socketOptions);

                if (!string.IsNullOrWhiteSpace(_config["SMTP_USERNAME"]))
                {
                    await client.AuthenticateAsync(_config["SMTP_USERNAME"], _config["SMTP_PASSWORD"]);
                }

                await client.SendAsync(message);
                _logger.LogInformation("Mail was sent to {mail receiver} via {host}:{port}", email.To.Email, uri.Host, uri.Port);
                await client.DisconnectAsync(true);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Failed to send email to {mailReceiver} via {host}:{port}", email.To.Email, uri.Host, uri.Port);
                throw new InvalidOperationException("Failed to send email.", ex);
            }
        }

        private static SecureSocketOptions DetermineSecureSocketOptions(Uri uri)
        {
            if (uri.Scheme.Equals("smtps", StringComparison.OrdinalIgnoreCase) || uri.Port == 465)
            {
                return SecureSocketOptions.SslOnConnect;
            }

            if (uri.Host.Equals("localhost", StringComparison.OrdinalIgnoreCase) ||
                uri.Host.Equals("127.0.0.1", StringComparison.OrdinalIgnoreCase) ||
                uri.Host.Equals("::1", StringComparison.OrdinalIgnoreCase))
            {
                return SecureSocketOptions.None;
            }

            return SecureSocketOptions.StartTlsWhenAvailable;
        }
    }
}
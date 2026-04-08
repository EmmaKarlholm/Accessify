using accessify_ai.Server.Domain.Commands.EmailCommands;
using accessify_ai.Server.Infrastructure.Data.Interfaces;
using Org.BouncyCastle.Asn1.X509.SigI;

namespace accessify_ai.Server.Domain.Handlers;

public static class EmailHandler
{
    public static async Task HandleAsync(SendEmailCommand cmd, IEmailService emailService)
    {
        // Use an IMessageBus's PublishAsync method to send mail, ie 
        // await bus.PublishAsync(new SendEmailCommand("person@example.com", "This is a subject line", "Email's body"));
        await emailService.SendEmailAsync
        (
            cmd.to,
            cmd.subject,
            cmd.body
        );
    }
}
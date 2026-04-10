using accessify_ai.Server.Domain.ValueObjects;

namespace accessify_ai.Server.Domain.Commands.EmailCommands
{
    public record SendEmailCommand
    (
        Email email,
        string userId,
        string token,
        bool? isWelcomeEmail
    );
}
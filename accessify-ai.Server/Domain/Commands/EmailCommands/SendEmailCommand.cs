namespace accessify_ai.Server.Domain.Commands.EmailCommands
{
    public record SendEmailCommand
    (
        string to,
        string subject,
        string body
    );
}

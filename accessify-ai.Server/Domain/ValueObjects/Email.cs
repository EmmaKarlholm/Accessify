namespace accessify_ai.Server.Domain.ValueObjects
{
    public record Email
    (
        string to,
        string subject,
        string body
    );
}

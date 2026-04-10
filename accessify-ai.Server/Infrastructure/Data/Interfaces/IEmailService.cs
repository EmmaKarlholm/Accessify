namespace accessify_ai.Server.Infrastructure.Data.Interfaces
{
    public interface IEmailService
    {
        Task SendEmailAsync(string to, string subject, string body);
    }
}

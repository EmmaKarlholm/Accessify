using Infrastructure.Data.Helpers;

namespace accessify_ai.Server.Infrastructure.Data.Interfaces
{
    public interface IEmailService
    {
        Task SendEmailAsync(Email email);
    }
}

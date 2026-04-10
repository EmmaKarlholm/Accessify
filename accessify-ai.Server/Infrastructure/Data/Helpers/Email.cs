using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Infrastructure.Data.Interfaces;

namespace Infrastructure.Data.Helpers
{
    public class Email(User to, string subject, IEmailTemplate emailTemplate)
    {
        public User To { get; } = to;
        public string Subject { get; } = subject;
        public IEmailTemplate EmailTemplate { get; } = emailTemplate;
    }
}
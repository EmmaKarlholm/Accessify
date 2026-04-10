using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Infrastructure.Data.Interfaces;

namespace Infrastructure.Data.Helpers
{
    /// <summary>
    /// Email Object used in conjunction with email server to send an email
    /// </summary>
    /// <param name="to">The user you want to send an email to</param>
    /// <param name="subject">The subject of the email</param>
    /// <param name="emailTemplate">The template used for structuring your email</param>
    public class Email(User to, string subject, IEmailTemplate emailTemplate)
    {
        public User To { get; } = to;
        public string Subject { get; } = subject;
        public IEmailTemplate EmailTemplate { get; } = emailTemplate;
    }
}
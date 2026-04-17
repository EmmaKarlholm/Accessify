using accessify_ai.Server.Domain.Entities;

namespace accessify_ai.Server.Infrastructure.Data.Interfaces
{
    /// <summary>
    /// Template used for strucuring an email body
    /// </summary>
    public interface IEmailTemplate
    {
        /// <summary>
        /// Gets the html string for that specific email template
        /// </summary>
        /// <returns></returns>
        string GetBody();
    }
}

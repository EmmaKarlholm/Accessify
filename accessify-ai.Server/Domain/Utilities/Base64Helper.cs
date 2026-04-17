using System.Text;
using Microsoft.AspNetCore.WebUtilities;

namespace accessify_ai.Server.Domain.Utilities
{
    public static class Base64Helper
    {
        public static bool TryBase64UrlDecode(string token, out string result)
        {
            result = null!;

            if (string.IsNullOrWhiteSpace(token))
            {
                return false;
            }

            try
            {
                byte[] decodedBytes = WebEncoders.Base64UrlDecode(token);
                result = Encoding.UTF8.GetString(decodedBytes);
                return true;
            }
            catch (FormatException)
            {
                result = string.Empty;
                return false;
            }
        }
    }
}
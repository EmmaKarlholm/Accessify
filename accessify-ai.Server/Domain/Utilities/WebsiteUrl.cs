namespace accessify_ai.Server.Domain.Utilities
{
    public static class WebsiteUrl
    {
        public static bool TryNormalize(string? input, out string normalizedUrl)
        {
            normalizedUrl = string.Empty;

            if (string.IsNullOrWhiteSpace(input))
            {
                return false;
            }

            var candidate = input.Trim();

            if (!candidate.StartsWith("http://", StringComparison.OrdinalIgnoreCase)
                && !candidate.StartsWith("https://", StringComparison.OrdinalIgnoreCase))
            {
                candidate = $"https://{candidate}";
            }

            if (!Uri.TryCreate(candidate, UriKind.Absolute, out var uri))
            {
                return false;
            }

            if (uri.Scheme != Uri.UriSchemeHttp && uri.Scheme != Uri.UriSchemeHttps)
            {
                return false;
            }

            var host = uri.Host.Trim('.');

            if (host.Length == 0 || !host.Contains('.'))
            {
                return false;
            }

            var builder = new UriBuilder(uri)
            {
                Host = uri.Host.ToLowerInvariant(),
                Scheme = uri.Scheme.ToLowerInvariant(),
                Fragment = string.Empty
            };

            if ((builder.Scheme == Uri.UriSchemeHttp && builder.Port == 80)
                || (builder.Scheme == Uri.UriSchemeHttps && builder.Port == 443))
            {
                builder.Port = -1;
            }

            normalizedUrl = builder.Uri.AbsoluteUri.TrimEnd('/');

            return true;
        }
    }
}
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Infrastructure.Data.Interfaces;

public class LinkEmailTemplate(string title, string paragraph, string linkText, Uri url) : IEmailTemplate
{
    public string Title { get; } = title;
    public string Paragraph { get; } = paragraph;
    public string LinkText { get; } = linkText;
    public Uri URL { get; } = url;

    public string GetBody()
    {
        return $@"
        <h1>{Title}</h1>
        <p>{Paragraph}</p>
        <a href='{URL.AbsoluteUri}'>{LinkText}</a>
        ";
    }
}
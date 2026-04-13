using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Infrastructure.Data.Interfaces;

public class TwoLinkEmailTemplate
(
    string title,
    string paragraph, 
    string linkText, 
    Uri url, 
    string paragraph2, 
    string linkText2, 
    Uri url2
)
    : IEmailTemplate
{
    public string Title { get; } = title;
    public string Paragraph { get; } = paragraph;
    public string LinkText { get; } = linkText;
    public Uri URL { get; } = url;
    public string Paragraph2 { get; } = paragraph2;
    public string LinkText2 { get; } = linkText2;
    public Uri URL2 { get; } = url2;

    public string GetBody()
    {
        return $@"
        <h1>{Title}</h1>
        <p>{Paragraph}</p>
        <a href='{URL.AbsoluteUri}'>{LinkText}</a>
        <p>{Paragraph2}</p>
        <a href='{URL2.AbsoluteUri}'>{LinkText2}</a>
        ";
    }
}
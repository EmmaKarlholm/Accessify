using accessify_ai.Server.Domain.DTOs.WebsiteDtos;

namespace accessify_ai.Server.Domain.DTOs.WebsiteDtos
{
    /// <summary>
    /// The result of a CreateWebsite request going through the CreateWebsiteHandler.
    /// </summary>
    /// <param name="Website">The CreateWebsiteResponse when creating a website.</param>
    /// <param name="ErrorList">A full list of errors to be handled on the frontend.</param>
    public record CreateWebsiteResult
    (
        CreateWebsiteResponse? Website,
        List<string> ErrorList
    )
    {
        public bool WasSuccessful => ErrorList.Count == 0;
    };
}

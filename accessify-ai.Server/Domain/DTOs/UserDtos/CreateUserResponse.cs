namespace accessify_ai.Server.Domain.DTOs.UserDtos
{
    public record CreateUserResponse
    (
        string id,
        string username,
        string fullname,
        string email
    );
}
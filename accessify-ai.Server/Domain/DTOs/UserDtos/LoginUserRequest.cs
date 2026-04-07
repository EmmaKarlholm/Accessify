namespace accessify_ai.Server.Domain.DTOs.UserDtos
{
    public record LoginUserRequest
    (
        string email,
        string username,
        string password
    );
}

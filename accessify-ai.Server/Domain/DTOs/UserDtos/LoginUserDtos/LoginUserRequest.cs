namespace accessify_ai.Server.Domain.DTOs.UserDtos
{
    public record LoginUserRequest
    (
        string username,
        string password
    );
}

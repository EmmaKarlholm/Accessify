namespace accessify_ai.Server.Domain.DTOs.UserDtos
{
    public record CreateUserRequest
    (
        string username,
        string name,
        string email,
        string password
    );
}

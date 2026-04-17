namespace accessify_ai.Server.Domain.DTOs.UserDtos
{
    public record UserResponse
    (
        string Id,
        string Username,
        string Fullname,
        string Email
    );
}
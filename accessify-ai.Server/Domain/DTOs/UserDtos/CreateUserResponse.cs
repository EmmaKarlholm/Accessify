namespace accessify_ai.Server.Domain.DTOs.UserDtos
{
    public record UserDTO
    (
        string id,
        string username,
        string fullname,
        string email
    );
}
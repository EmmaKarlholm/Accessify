namespace accessify_ai.Server.Domain.DTOs.UserDtos
{
    public record UpdateUserPasswordRequest
    (
        string CurrentPassword,
        string NewPassword
    );
}
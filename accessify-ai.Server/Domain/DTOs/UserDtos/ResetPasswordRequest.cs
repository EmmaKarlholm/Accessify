namespace accessify_ai.Server.Domain.DTOs.UserDtos
{
    public record ResetPasswordRequest
    (
        string Username,
        string NewPassword,
        string PasswordResetToken
    );
}

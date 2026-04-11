namespace accessify_ai.Server.Domain.DTOs.UserDtos
{
    public record ResetPasswordRequest
    (
        string UserId,
        string OldPassword,
        string NewPassword,
        string PasswordResetToken
    );
}

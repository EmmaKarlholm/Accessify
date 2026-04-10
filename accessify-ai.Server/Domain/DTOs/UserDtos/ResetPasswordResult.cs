using Microsoft.AspNetCore.Identity;

namespace accessify_ai.Server.Domain.DTOs.UserDtos
{
    public record ResetPasswordResult
    (
        bool CorrectPassword,
        bool PasswordResetSuccessful
    );
}
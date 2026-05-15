namespace accessify_ai.Server.Domain.DTOs.UserDtos
{
    public record ResetPasswordResult
    (
        bool WasSuccessful,
        string? Email
    );
}
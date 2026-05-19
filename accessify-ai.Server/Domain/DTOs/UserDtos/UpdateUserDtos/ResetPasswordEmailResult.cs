namespace accessify_ai.Server.Domain.DTOs.UserDtos
{
    public record ResetPasswordEmailResult
    (
        bool WasSuccessful,
        string? Email
    );
}
namespace accessify_ai.Server.Domain.DTOs.UserDtos
{
    public record ResetPasswordEmailRequest
    (
        string UserId,
        string Token
    );
}
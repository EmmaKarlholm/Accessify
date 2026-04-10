namespace accessify_ai.Server.Domain.DTOs.EmailDtos
{
    public record ConfirmEmailRequest
    (
        string userId,
        string token
    );
}

namespace accessify_ai.Server.Domain.DTOs.UserDtos
{
    public record UpdateUserFullnameResponse
    (
        bool Succeeded,
        string Message,
        UserResponse? UserResponse
    );
}
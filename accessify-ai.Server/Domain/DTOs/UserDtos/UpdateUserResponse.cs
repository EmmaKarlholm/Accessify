using Microsoft.AspNetCore.Identity;

namespace accessify_ai.Server.Domain.DTOs.UserDtos
{
    public record UpdateUserResponse
    (
        UserResponse? UserResponse,
        List<IdentityError>? IdentityErrors
    );
}
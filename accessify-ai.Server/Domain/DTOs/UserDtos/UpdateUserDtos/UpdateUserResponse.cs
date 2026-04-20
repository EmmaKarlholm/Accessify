using Microsoft.AspNetCore.Identity;

namespace accessify_ai.Server.Domain.DTOs.UserDtos
{
    public record UpdateUserResponse
    (
        bool Succeeded,
        List<IdentityError>? IdentityErrors,
        UserResponse? UserResponse
    );
}
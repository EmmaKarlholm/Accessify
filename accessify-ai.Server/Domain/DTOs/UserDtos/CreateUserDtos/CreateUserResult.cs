using Microsoft.AspNetCore.Identity;

namespace accessify_ai.Server.Domain.DTOs.UserDtos
{
    public record CreateUserResult
    (
        UserResponse? UserResponse,
        SignInResult? SignInResult,
        List<IdentityError> IdentityErrors,
        string? Token = null
    );
}
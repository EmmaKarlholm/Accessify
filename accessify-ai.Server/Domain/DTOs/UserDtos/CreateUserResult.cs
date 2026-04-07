using Microsoft.AspNetCore.Identity;

namespace accessify_ai.Server.Domain.DTOs.UserDtos
{
    public record CreateUserResult
    (
        CreateUserResponse? UserResponse,
        SignInResult? SignInResult,
        List<IdentityError> IdentityErrors
    );
}
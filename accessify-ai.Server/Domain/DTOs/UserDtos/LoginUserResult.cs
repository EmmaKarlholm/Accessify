using Microsoft.AspNetCore.Identity;

namespace accessify_ai.Server.Domain.DTOs.UserDtos
{
    public record LoginUserResult
    (
        UserResponse? UserResponse,
        SignInResult? SignInResult
    );
}
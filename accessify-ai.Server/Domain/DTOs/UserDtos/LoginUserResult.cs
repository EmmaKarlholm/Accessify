using Microsoft.AspNetCore.Identity;

namespace accessify_ai.Server.Domain.DTOs.UserDtos
{
    public record LoginUserResult
    (
        UserDTO? UserResponse,
        SignInResult? SignInResult
    );
}
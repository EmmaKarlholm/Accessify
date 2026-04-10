using accessify_ai.Infrastructure.Data.Interfaces;
using accessify_ai.Server.Domain.Commands.UserCommands;
using accessify_ai.Server.Domain.DTOs.UserDtos;

namespace accessify_ai.Server.Domain.Handlers;

public static class UpdateUserFullnameHandler
{
    public static async Task<UserResponse?> HandleAsync(UpdateUserFullnameCommand cmd, IUserRepository userRepository, CancellationToken ct)
    {
        var user = await userRepository.GetUserById(cmd.UserId);

        if (user is null)
            return null;

        user.FullName = cmd.Fullname;

        var result = await userRepository.UpdateUserFullname(user, ct);

        return new UserResponse
        (
            result.Id,
            result.UserName!,
            result.FullName,
            result.Email!
        );
    }
}
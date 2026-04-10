using accessify_ai.Infrastructure.Data.Interfaces;
using accessify_ai.Server.Domain.Commands.UserCommands;
using accessify_ai.Server.Domain.DTOs.UserDtos;

namespace accessify_ai.Server.Domain.Handlers;

public static class UpdateUserPasswordHandler
{
    public static async Task<UpdateUserResponse> HandleAsync(UpdateUserPasswordCommand cmd, IUserRepository userRepository, CancellationToken ct)
    {
        var user = await userRepository.GetUserById(cmd.UserId);

        if (user is null)
            return new UpdateUserResponse(null, null);

        var result = await userRepository.UpdateUserPassword(user, cmd.CurrentPassword, cmd.NewPassword);

        if (!result.Succeeded)
        {
            return new UpdateUserResponse(null, result.Errors.ToList());
        }

        var userResponse = new UserResponse
        (
            user.Id,
            user.UserName!,
            user.FullName,
            user.Email!
        );

        return new UpdateUserResponse(userResponse, null);
    }
}
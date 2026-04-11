using accessify_ai.Infrastructure.Data.Interfaces;
using accessify_ai.Server.Domain.Commands.UserCommands;
using accessify_ai.Server.Domain.DTOs.UserDtos;
using accessify_ai.Server.Domain.Entities;
using Microsoft.AspNetCore.Identity;

namespace accessify_ai.Server.Domain.Handlers;

public static class UpdateUserPasswordHandler
{
    public static async Task<UpdateUserResponse> HandleAsync(UpdateUserPasswordCommand cmd, UserManager<User> userManager)
    {
        var user = await userManager.FindByIdAsync(cmd.UserId);

        if (user is null)
            return new UpdateUserResponse(false, null);

        var result = await userManager.ChangePasswordAsync(user, cmd.CurrentPassword, cmd.NewPassword);

        if (!result.Succeeded)
        {
            return new UpdateUserResponse(result.Succeeded, result.Errors.ToList());
        }

        var userResponse = new UserResponse
        (
            user.Id,
            user.UserName!,
            user.FullName,
            user.Email!
        );

        return new UpdateUserResponse(result.Succeeded, result.Errors.ToList());
    }
}
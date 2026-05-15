using accessify_ai.Server.Domain.Commands.UserCommands;
using accessify_ai.Server.Domain.DTOs.UserDtos;
using accessify_ai.Server.Domain.Entities;
using Microsoft.AspNetCore.Identity;

namespace accessify_ai.Server.Domain.Handlers
{
    public static class UpdateUserUsernameHandler
    {
        public static async Task<UpdateUserResponse> HandleAsync(UpdateUserUsernameCommand cmd, UserManager<User> userManager)
        {
            var user = await userManager.FindByIdAsync(cmd.UserId);

            if (user is null)
                return new UpdateUserResponse(false, null, null);

            var result = await userManager.SetUserNameAsync(user, cmd.Username);

            if (!result.Succeeded)
            {
                return new UpdateUserResponse(result.Succeeded, result.Errors.ToList(), null);
            }

            var response = new UserResponse
            (
                user.Id,
                user.UserName!,
                user.FullName,
                user.Email!
            );

            return new UpdateUserResponse(result.Succeeded, result.Errors.ToList(), response);
        }
    }
}
using accessify_ai.Server.Domain.Commands.UserCommands;
using accessify_ai.Server.Domain.DTOs.UserDtos;
using accessify_ai.Server.Domain.Entities;
using Microsoft.AspNetCore.Identity;

namespace accessify_ai.Server.Domain.Handlers
{
    public static class UpdateUserEmailHandler
    {
        public static async Task<UpdateUserResponse> HandleAsync(UpdateUserEmailCommand cmd, UserManager<User> userManager)
        {
            var user = await userManager.FindByIdAsync(cmd.UserId);

            if (user is null)
                return new UpdateUserResponse(false, null, null);

            // TODO: Update this to ChangeEmailAsync() and implement GenerateChangeEmailTokenAsync() that is sent to new email
            // with our email service. See Microsoft documentation for more information.
            var result = await userManager.SetEmailAsync(user, cmd.Email);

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
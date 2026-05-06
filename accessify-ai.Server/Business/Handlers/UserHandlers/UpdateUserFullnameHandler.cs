using accessify_ai.Infrastructure.Data.Interfaces;
using accessify_ai.Server.Domain.Commands.UserCommands;
using accessify_ai.Server.Domain.DTOs.UserDtos;
using accessify_ai.Server.Domain.Entities;
using Microsoft.AspNetCore.Identity;

namespace accessify_ai.Server.Domain.Handlers
{
    public static class UpdateUserFullnameHandler
    {
        public static async Task<UpdateUserFullnameResponse> HandleAsync(UpdateUserFullnameCommand cmd, IUserRepository userRepository, UserManager<User> userManager, CancellationToken ct)
        {
            var user = await userManager.FindByIdAsync(cmd.UserId);

            if (user is null)
                return new UpdateUserFullnameResponse(false, "User was not found.", null);

            user.FullName = cmd.Fullname;

            var result = await userRepository.UpdateUserFullname(user, ct);

            if (result is null)
            {
                return new UpdateUserFullnameResponse(false, "Updating full name failed.", null);
            }

            var response = new UserResponse
            (
                user.Id,
                user.UserName!,
                user.FullName,
                user.Email!
            );

            return new UpdateUserFullnameResponse(true, "Updating full name suceeded", response);
        }
    }
}
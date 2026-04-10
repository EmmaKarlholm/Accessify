using accessify_ai.Infrastructure.Data.Interfaces;
using accessify_ai.Server.Domain.Commands.UserCommands;
using accessify_ai.Server.Domain.DTOs.UserDtos;

namespace accessify_ai.Server.Domain.Handlers;

public static class UpdateUserFullnameHandler
{
    public static async Task<(bool succeeced, string message)> HandleAsync(UpdateUserFullnameCommand cmd, IUserRepository userRepository, CancellationToken ct)
    {
        var user = await userRepository.GetUserById(cmd.UserId);

        if (user is null)
            return (false, "User was not found.");

        user.FullName = cmd.Fullname;

        var result = await userRepository.UpdateUserFullname(user, ct);

        if (result is null)
        {
            return (false, "Updating full name failed.");
        }

        return (true, "Updating full name suceeded");
    }
}
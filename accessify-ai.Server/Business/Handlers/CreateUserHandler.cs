using accessify_ai.Infrastructure.Data.Interfaces;
using accessify_ai.Server.Domain.DTOs.UserDtos;
using accessify_ai.Server.Domain.Commands.UserCommands;
using accessify_ai.Server.Domain.Entities;
using Microsoft.AspNetCore.Identity;

namespace accessify_ai.Server.Business.Handlers
{
    public static class CreateUserHandler
    {

        public static async Task<CreateUserResult> HandleAsync(
            CreateUserCommand cmd,
            IUserRepository _userRepository,
            SignInManager<User> _signInManager,
            CancellationToken ct,
            UserManager<User> _userManager)
        {
            var newUser = new User
            {
                UserName = cmd.username,
                FullName = cmd.name,
                Email = cmd.email
            };

            var result = await _userRepository.CreateUser(newUser, cmd.password);

            if (!result.Succeeded)
            {
                return new CreateUserResult(null, null, result.Errors.ToList());
            }

            var token = await _userManager.GenerateEmailConfirmationTokenAsync(newUser);

            var signInResult = await _signInManager.PasswordSignInAsync(newUser.UserName, cmd.password, true, false);

            var userResponse = new UserResponse
            (
                newUser.Id,
                newUser.UserName,
                newUser.FullName,
                newUser.Email
            );

            return new CreateUserResult(userResponse, signInResult, result.Errors.ToList(), token);
        }
    }
}
using accessify_ai.Infrastructure.Data.Interfaces;
using accessify_ai.Infrastructure.Data.Repositories;
using accessify_ai.Server.Domain.Commands.UserCommands;
using accessify_ai.Server.Domain.DTOs.UserDtos;
using accessify_ai.Server.Domain.Entities;
using Microsoft.AspNetCore.Identity;

namespace accessify_ai.Server.Business.Handlers
{
    public class LoginUserHandler
    {
        private readonly IUserRepository _userRepository;
        private readonly SignInManager<User> _signInManager;

        public LoginUserHandler(IUserRepository userRepository, SignInManager<User> signInManager)
        {
            _userRepository = userRepository;
            _signInManager = signInManager;
        }

        public async Task<LoginUserResult> HandleAsync(LoginUserCommand cmd, CancellationToken ct)
        {
            var userResult = await _signInManager.PasswordSignInAsync(
                userName: cmd.username,
                password: cmd.password,
                isPersistent: true,
                lockoutOnFailure: true);

            if (userResult.IsLockedOut)
            {
                return new(null, SignInResult.LockedOut);
            }

            if (!userResult.Succeeded)
            {
                return new(null, SignInResult.Failed);
            }
            var user = await _userRepository.GetUserByUsername(cmd.username);

            if (user == null)
            {
                return new(null, SignInResult.Failed);
            }

            return new(new(user.Id, user.UserName!, user.FullName, user.Email!), userResult);
        }
    }
}

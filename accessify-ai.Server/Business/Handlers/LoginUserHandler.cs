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

        public async Task<SignInResult> HandleAsync(LoginUserCommand cmd, CancellationToken ct)
        {
            bool suppliedEmail;

            if (!string.IsNullOrEmpty(cmd.email))
            {
                suppliedEmail = true;
            }
            else if (!string.IsNullOrEmpty(cmd.username))
            {
                suppliedEmail = false;
            }
            else
            {
                return SignInResult.Failed;
            }

            var user = (suppliedEmail
                ? await _userRepository.GetUserByEmail(cmd.email)
                : await _userRepository.GetUserByUsername(cmd.username)
            );

            if (user == null
                || user.UserName == null
                || user.Email == null)
            {
                return SignInResult.Failed;
            }

            return await _signInManager.PasswordSignInAsync(
                userName: user.UserName,
                password: cmd.password,
                isPersistent: true,
                lockoutOnFailure: false
            );
        }
    }
}

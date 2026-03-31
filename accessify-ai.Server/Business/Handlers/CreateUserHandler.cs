using accessify_ai.Infrastructure.Data.Interfaces;
using accessify_ai.Server.Domain.Entities;
using JasperFx.Core.Reflection;
using Microsoft.AspNetCore.Identity;

namespace accessify_ai.Server.Business.Handlers
{
    public record CreateUserCommand
    (
        string username,
        string name,
        string email,
        string password
    );
    public record UserResponseDto
    (
        string id,
        string username,
        string fullname,
        string email
    );
    public record CreateUserResult
    (
        UserResponseDto? UserResponse,
        SignInResult? SignInResult,
        List<IdentityError> IdentityError
    );
    public class CreateUserHandler
    {
        private readonly IUserRepository _userRepository;
        private readonly SignInManager<User> _signInManager;

        public CreateUserHandler(IUserRepository userRepository, SignInManager<User> signInManager)
        {
            _userRepository = userRepository;
            _signInManager = signInManager;
        }

        public async Task<CreateUserResult> HandleAsync(CreateUserCommand cmd, CancellationToken ct)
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

            var signInResult = await _signInManager.PasswordSignInAsync(newUser.UserName, cmd.password, true, false);

            var userResponse = new UserResponseDto
            (
                newUser.Id,
                newUser.UserName,
                newUser.FullName,
                newUser.Email
            );

            return new CreateUserResult(userResponse, signInResult, result.Errors.ToList());
        }
    }
}
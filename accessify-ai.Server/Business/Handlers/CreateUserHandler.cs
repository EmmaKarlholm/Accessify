using accessify_ai.Infrastructure.Data.Interfaces;
using accessify_ai.Server.Domain.Entities;
using JasperFx.Core.Reflection;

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
        string email,
        string username
    );
    public record CreateUserResult
    (
        UserResponseDto? UserResponse,
        string? DuplicateError
    );
    public class CreateUserHandler
    {
        private readonly IUserRepository _userRepository;

        public CreateUserHandler(IUserRepository userRepository)
        {
            _userRepository = userRepository;
        }

        public async Task<CreateUserResult> HandleAsync(CreateUserCommand cmd, CancellationToken ct)
        {
            // Makes one call to database to check if Username or Email already exists
            var existingUsers = await _userRepository.GetUsersByEmailOrUsername(cmd.username, cmd.email);

            // Returns error message depending on what collided
            if (existingUsers.Any())
            {
                if (existingUsers.Any(u => u.UserName == cmd.username))
                    return new CreateUserResult(null, $"The username {cmd.username} is already in use.");

                if (existingUsers.Any(u => u.Email == cmd.email))
                    return new CreateUserResult(null, $"The email {cmd.email} is already in use");
            }

            var newUser = new User
            {
                UserName = cmd.username,
                FullName = cmd.name,
                Email = cmd.email
            };

            var result = await _userRepository.CreateUser(newUser, cmd.password);

            if (!result.Succeeded)
            {
                var errorMessages = string.Join(", ", result.Errors.Select(e => e.Description));
                return new CreateUserResult(null, $"Not able to create user: {errorMessages}");
            }

            var newUserDto = new UserResponseDto
            (
                newUser.Id ?? throw new InvalidOperationException("Created user is missing id"),
                newUser.Email ?? throw new InvalidOperationException("Created user is missing email"),
                newUser.UserName ?? throw new InvalidOperationException("Created user is missing username")
            );

            return new CreateUserResult(newUserDto, null);
        }
    }
}
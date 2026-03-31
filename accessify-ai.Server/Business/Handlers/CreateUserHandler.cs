using accessify_ai.Infrastructure.Data.Interfaces;
using accessify_ai.Server.Domain.Entities;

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
            // TODO: Update the duplication checks to make only ONE database call instead of two. 
            // We need to make a new method that checks both at the same time in IUserRepository 
            // to be more efficient
            if(_userRepository.GetUserByEmail(cmd.email) != null)
            {
                return new CreateUserResult(null, $"The email {cmd.email} is already in use");
            }
            if (_userRepository.GetUserByUsername(cmd.username) != null)
            {
                return new CreateUserResult(null, $"The username {cmd.username} is already in use");
            }

            // TODO: Create a passwordService and call it here to generate a password!

            // TODO: insert hashed password (will be implemented)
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
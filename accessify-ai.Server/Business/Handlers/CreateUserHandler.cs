using accessify_ai.Infrastructure.Data.Interfaces;
using accessify_ai.Server.Domain.Entities;

namespace accessify_ai.Server.Business.Handlers
{

    public class DuplicateEmailException : Exception
    {
        public DuplicateEmailException(string email)
            : base($"A user with the email '{email}' already exists.")
        {
        }
    }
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
    public class CreateUserHandler
    {
        private readonly IUserRepository _userRepository;

        public CreateUserHandler(IUserRepository userRepository)
        {
            _userRepository = userRepository;
        }

        public async Task<UserResponseDto> HandleAsync(CreateUserCommand cmd, CancellationToken ct)
        {
            /* TODO:
            3. Call the password service to generate password.
            4. Create UserResponeDto.
            5. Return DTO.
            */

            if(_userRepository.GetUserByEmail(cmd.email) != null)
            {
                // Return that email is already in use.
            }

            if (_userRepository.GetUserByUsername(cmd.username) != null)
            {
                // Return that username is already in use.
            }

            // TODO: Create a passwordService and call it here to generate a password!

            var newUser = _userRepository.CreateUser(cmd.username, cmd.name, cmd.email, /*string passwordHash*/);



            var dto = new UserResponseDto
            {
                id = newUser.Id,
                email = newUser.Email,
                username = newUser.UserName
            };

            return dto;

        }
    }
}
using accessify_ai.Infrastructure.Data.Interfaces;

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
            1. Validate that email is not taken through the db.
            2. Validate that username is not taken through the db.
            3. Call the password service to generate password.
            4. Create UserResponeDto.
            5. Return DTO.
            */
        }
    }
}
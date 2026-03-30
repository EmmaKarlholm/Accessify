namespace accessify_ai.Server.Business.Handlers
{
    public class CreateUserHandler
    {
        public record CreateUserCommand
        (
            string name,
            string email,
            string password
        );
    }
}
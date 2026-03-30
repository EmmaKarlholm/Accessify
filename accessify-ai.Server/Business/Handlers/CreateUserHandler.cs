namespace accessify_ai.Server.Business.Handlers
{
    public record CreateUserCommand
    (
            string name,
            string email,
            string password
    );
    public class CreateUserHandler
    {

    }
}
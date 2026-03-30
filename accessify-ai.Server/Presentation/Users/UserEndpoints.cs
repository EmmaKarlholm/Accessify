using static accessify_ai.Server.Business.Handlers.CreateUserHandler;
using Wolverine;

namespace accessify_ai.Server.Presentation.Users
{
    public static class UserEndpoints 
    {
        public static void MapUserEndpoints(this IEndpointRouteBuilder app)
        {
            var group = app.MapGroup("/api/users").WithTags("Users");
            
            group.MapPost("/", async (CreateUserCommand cmd, IMessageBus bus, CancellationToken ct) =>
            {
                await bus.InvokeAsync(cmd, ct);
                return Results.Created("User account has successfully been created", cmd);
            });
        } 
    }
}


namespace accessify_ai.Server.Presentation.Users
{
    public static class UserEndpoints 
    {
        public static void MapUserEndpoints(this IEndpointRouteBuilder app)
        {
            var group = app.MapGroup("/api/users").WithTags("Users");
            
        }
    }
}
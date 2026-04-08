using accessify_ai.Server.Domain.DTOs.UserDtos;
using FluentValidation;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Identity;
using Wolverine;
using accessify_ai.Server.Domain.Commands.EmailCommands;

namespace accessify_ai.Server.Presentation.Email
{
    public static class EmailEndpoints
    {
        public static void MapEmailEndpoints(this IEndpointRouteBuilder app)
        {
            app.MapPost("/api/mailpit", async (SendEmailCommand cmd, IMessageBus bus) =>
            {
                await bus.PublishAsync
                (
                    cmd
                );

                return Results.Accepted();
            }).WithTags("Email");
        }
    }
}

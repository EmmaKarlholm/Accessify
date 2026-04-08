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
            // TODO: require authorisation and stuff, we can't have people
            //       send emails to people through our API
            app.MapPost("/api/mailpit", async (SendEmailCommand cmd, IMessageBus bus) =>
            {
                await bus.PublishAsync
                (
                    cmd
                );

                return Results.Accepted();
            }).WithTags("Email"); // TODO: Figure out what these tags actually are and if they're being used correctly
        }
    }
}

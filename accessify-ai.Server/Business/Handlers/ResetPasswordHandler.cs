using accessify_ai.Infrastructure.Data.Interfaces;
using accessify_ai.Infrastructure.Data.Repositories;
using accessify_ai.Server.Domain.Commands.UserCommands;
using accessify_ai.Server.Domain.DTOs.UserDtos;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Infrastructure.Data.Interfaces;
using Microsoft.AspNetCore.Identity;

namespace accessify_ai.Server.Business.Handlers
{
    public class ResetPasswordHandler
    {
        public async Task HandleAsync(ResetPasswordCommand cmd, IUserRepository _userRepository, UserManager<User> _userManager, IEmailService _emailService, CancellationToken ct)
        {

        }
    }
}

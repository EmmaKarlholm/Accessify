using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace accessify_ai.Server.Domain.Commands.UserCommands
{
    public record CreateWebsiteCommand(string Title, string BaseURL, string UserId);
}
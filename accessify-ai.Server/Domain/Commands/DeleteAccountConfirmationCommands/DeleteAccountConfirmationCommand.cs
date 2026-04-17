using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace accessify_ai.Server.Domain.Commands.DeleteAccountConfirmationCommands
{
    public record DeleteAccountConfirmCommand(string UserId, string Token);
}
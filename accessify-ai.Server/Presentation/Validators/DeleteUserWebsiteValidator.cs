using accessify_ai.Server.Domain.Commands.WebsiteCommands;
using FluentValidation;

namespace accessify_ai.Server.Presentation.Validators
{
    public class DeleteUserWebsiteTitleValidator : AbstractValidator<DeleteUserWebsiteCommand>
    {
        public DeleteUserWebsiteTitleValidator()
        {
            RuleFor(x => x.UserWebsiteId)
                .NotEmpty().WithMessage("Website ID is required");

            RuleFor(x => x.UserId)
                .NotEmpty().WithMessage("User ID is required");
        }
    }
}

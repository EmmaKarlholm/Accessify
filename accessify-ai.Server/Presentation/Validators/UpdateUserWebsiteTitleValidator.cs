using accessify_ai.Server.Domain.Commands.WebsiteCommands;
using FluentValidation;

namespace accessify_ai.Server.Presentation.Validators
{
    public class UpdateUserWebsiteTitleValidator : AbstractValidator<UpdateUserWebsiteTitleCommand>
    {
        public UpdateUserWebsiteTitleValidator()
        {
            RuleFor(x => x.UserWebsiteId)
                .NotEmpty().WithMessage("Website ID is required");

            RuleFor(x => x.UserId)
                .NotEmpty().WithMessage("User ID is required");

            RuleFor(x => x.Title)
                .NotEmpty().WithMessage("Title is required")
                .MaximumLength(200).WithMessage("Title must not exceed 200 characters");
        }
    }
}

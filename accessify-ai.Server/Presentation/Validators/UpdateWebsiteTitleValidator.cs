using accessify_ai.Server.Domain.Commands.WebsiteCommands;
using FluentValidation;

namespace accessify_ai.Server.Presentation.Validators
{
    public class UpdateWebsiteTitleValidator : AbstractValidator<UpdateWebsiteTitleCommand>
    {
        public UpdateWebsiteTitleValidator()
        {
            RuleFor(x => x.WebsiteId)
                .NotEmpty().WithMessage("Website ID is required");

            RuleFor(x => x.UserId)
                .NotEmpty().WithMessage("User ID is required");

            RuleFor(x => x.Title)
                .NotEmpty().WithMessage("Title is required")
                .MaximumLength(200).WithMessage("Title must not exceed 100 characters");
        }
    }
}

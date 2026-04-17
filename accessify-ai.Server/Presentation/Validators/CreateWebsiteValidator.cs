using accessify_ai.Server.Domain.Commands.WebsiteCommands;
using accessify_ai.Server.Domain.Utilities;
using FluentValidation;

namespace accessify_ai.Server.Presentation.Validators
{
    public class CreateWebsiteValidator : AbstractValidator<CreateWebsiteCommand>
    {
        public CreateWebsiteValidator()
        {
            RuleFor(x => x.Title)
                .NotEmpty().WithMessage("Website title is required.")
                .MaximumLength(200).WithMessage("Title cannot exceed 200 characters.");

            RuleFor(x => x.BaseURL)
                .NotEmpty().WithMessage("Base URL is required.")
                .Must(BeValidWebsiteUrl).WithMessage("Base URL must be a valid URL.");

            RuleFor(x => x.UserId)
                .NotEmpty().WithMessage("User Id is required");
        }

        private static bool BeValidWebsiteUrl(string url) => WebsiteUrl.TryNormalize(url, out _);
    }
}
using accessify_ai.Server.Domain.DTOs.UserDtos;
using FluentValidation;

namespace accessify_ai.Server.Presentation.Validators
{
    public class ForgotPasswordRequestValidator : AbstractValidator<ForgotPasswordRequest>
    {
        public ForgotPasswordRequestValidator()
        {
            RuleFor(u => u.Email)
                .NotEmpty().WithMessage("Email is required")
                .EmailAddress().WithMessage("Enter a valid e-mail");
        }
    }
}
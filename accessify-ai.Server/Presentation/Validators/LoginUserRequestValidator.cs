using accessify_ai.Server.Domain.DTOs.UserDtos;
using FluentValidation;

namespace accessify_ai.Server.Presentation.Validators
{
    public class LoginUserRequestValidator : AbstractValidator<LoginUserRequest>
    {
        public LoginUserRequestValidator()
        {
            RuleFor(x => x.password)
                .NotEmpty()
                .WithMessage("Password is required");

            RuleFor(x => x.username)
                .NotEmpty()
                .When(x => string.IsNullOrWhiteSpace(x.email))
                .WithMessage("Either username or email is required");

            RuleFor(x => x.email)
                .EmailAddress()
                .When(x => !string.IsNullOrWhiteSpace(x.email))
                .WithMessage("Enter a valid e-mail");
        }
    }
}

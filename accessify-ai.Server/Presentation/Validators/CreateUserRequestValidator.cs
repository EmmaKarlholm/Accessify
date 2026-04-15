using accessify_ai.Server.Domain.DTOs.UserDtos;
using accessify_ai.Server.Presentation.Validators.Rules;
using FluentValidation;

namespace accessify_ai.Server.Presentation.Validators
{
    public class CreateUserRequestValidator : AbstractValidator<CreateUserRequest>
    {
        public CreateUserRequestValidator()
        {
            RuleFor(u => u.username)
                .NotEmpty().WithMessage("Username is required")
                .Length(3, 50).WithMessage("Username must be between 3 and 50 characters");

            RuleFor(u => u.name)
                .NotEmpty().WithMessage("Full name is required")
                .Length(1, 100).WithMessage("Name must be between 1 and 100 characters");

            RuleFor(u => u.email)
                .NotEmpty().WithMessage("Email is required")
                .EmailAddress().WithMessage("Enter a valid e-mail");

            RuleFor(u => u.password)
                .NotEmpty().WithMessage(PasswordDefinition.PasswordRequired)
                .MinimumLength(PasswordDefinition.MinLength).WithMessage(PasswordDefinition.MinLengthLabel)
                .MaximumLength(PasswordDefinition.MaxLength).WithMessage(PasswordDefinition.MaxLengthLabel);
        }
    }
}
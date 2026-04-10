using accessify_ai.Server.Domain.DTOs.UserDtos;
using FluentValidation;

namespace accessify_ai.Server.Presentation.Validators
{
    public class CreateUserRequestValidator : AbstractValidator<CreateUserRequest>
    {
        // TODO: Validators should NOT be in presentation layer. It belongs to business layer.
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
                .NotEmpty().WithMessage("Password is required")
                .MinimumLength(12).WithMessage("Password must be at least 12 characters")
                .MaximumLength(100).WithMessage("Password cannot be above 100 characters");
        }
    }
}
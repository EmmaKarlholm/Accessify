using accessify_ai.Server.Domain.DTOs.UserDtos.DeleteAccountRequestDtos;
using FluentValidation;

namespace accessify_ai.Server.Presentation.Validators
{
    public class DeleteUserRequestValidator : AbstractValidator<DeleteUserRequest>
    {
        public DeleteUserRequestValidator()
        {
            RuleFor(x => x.password)
                .NotEmpty().WithMessage("Password is required")
                .MinimumLength(12).WithMessage("Password must be at least 12 characters")
                .MaximumLength(100).WithMessage("Password cannot be above 100 characters");
        }
    }
}

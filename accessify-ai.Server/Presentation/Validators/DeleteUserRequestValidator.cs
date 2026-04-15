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
                .MaximumLength(100).WithMessage("Password cannot be above 100 characters");
        }
    }
}

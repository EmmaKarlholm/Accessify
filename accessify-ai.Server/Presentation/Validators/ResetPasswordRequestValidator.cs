using accessify_ai.Server.Domain.DTOs.UserDtos;
using FluentValidation;

namespace accessify_ai.Server.Presentation.Validators
{
    public class ResetPasswordRequestValidator : AbstractValidator<ResetPasswordRequest>
    {
        public ResetPasswordRequestValidator()
        {
            RuleFor(u => u.UserId)
                .NotEmpty().WithMessage("User ID is required");

            RuleFor(u => u.OldPassword)
                .NotEmpty().WithMessage("Old password is required");

            RuleFor(u => u.NewPassword)
                .NotEmpty().WithMessage("New password is required")
                .MinimumLength(12).WithMessage("New password must be at least 12 characters")
                .MaximumLength(100).WithMessage("New password cannot be above 100 characters");

            RuleFor(u => u.PasswordResetToken)
                .NotEmpty().WithMessage("Password reset token is required");
        }
    }
}
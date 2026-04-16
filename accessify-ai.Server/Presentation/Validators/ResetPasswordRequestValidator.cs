using accessify_ai.Server.Domain.DTOs.UserDtos;
using accessify_ai.Server.Presentation.Validators.Extensions;
using FluentValidation;

namespace accessify_ai.Server.Presentation.Validators
{
    public class ResetPasswordRequestValidator : AbstractValidator<ResetPasswordRequest>
    {
        public ResetPasswordRequestValidator()
        {
            RuleFor(u => u.UserId)
                .NotEmpty().WithMessage("User ID is required");

            RuleFor(u => u.NewPassword)
                .ApplyNewPasswordRules();

            RuleFor(u => u.PasswordResetToken)
                .NotEmpty().WithMessage("Password reset token is required");
        }
    }
}
using accessify_ai.Server.Domain.DTOs.UserDtos;
using accessify_ai.Server.Presentation.Validators.Rules;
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
                .NotEmpty().WithMessage("New password is required")
                .MinimumLength(PasswordDefinition.MinLength).WithMessage(PasswordDefinition.NewMinLengthLabel)
                .MaximumLength(PasswordDefinition.MaxLength).WithMessage(PasswordDefinition.NewMaxLengthLabel);

            RuleFor(u => u.PasswordResetToken)
                .NotEmpty().WithMessage("Password reset token is required");
        }
    }
}
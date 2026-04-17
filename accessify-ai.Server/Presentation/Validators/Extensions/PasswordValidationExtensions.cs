using FluentValidation;
using FluentValidation.Validators;

namespace accessify_ai.Server.Presentation.Validators.Extensions
{
    public static class PasswordValidationExtensions
    {
        private const int minimumLength = 12;
        private const int maximumLength = 100;
        private const string passwordRequired = "Password is required";

        public static IRuleBuilderOptions<T, string> ApplyPasswordRules<T>(this IRuleBuilder<T, string> ruleBuilder)
        {
            return ruleBuilder
                .NotEmpty().WithMessage(passwordRequired)
                .MinimumLength(minimumLength).WithMessage($"Password must be at least {minimumLength} characters")
                .MaximumLength(maximumLength).WithMessage($"Password cannot be above {maximumLength} characters");
        }


        public static IRuleBuilderOptions<T, string> ApplyNewPasswordRules<T>(this IRuleBuilder<T, string> ruleBuilder)
        {
            return ruleBuilder
                .NotEmpty().WithMessage(passwordRequired)
                .MinimumLength(minimumLength).WithMessage($"New passwords must be at least {minimumLength} characters")
                .MaximumLength(maximumLength).WithMessage($"New password cannot be above {maximumLength} characters");
        }
    }
}

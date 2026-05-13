using FluentValidation;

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
                .MinimumLength(minimumLength).WithMessage($"Password must be at least {minimumLength} characters.")
                .MaximumLength(maximumLength).WithMessage($"Password cannot be above {maximumLength} characters.")
                .Matches(@"(?=.*\p{Ll})").WithMessage("Password must contain at least one lowercase character.")
                .Matches(@"(?=.*\p{Lu})").WithMessage("Password must contain at least one uppercase character.")
                .Matches(@"(?=.*\d)").WithMessage("Password must contain at least one digit.");
        }

        // Regexp info:
        //   \p{Ll} is all lower case,
        //   \p{Lu} is all upper case,
        //   Unicode is supported out of the gate with .NET

        public static IRuleBuilderOptions<T, string> ApplyNewPasswordRules<T>(this IRuleBuilder<T, string> ruleBuilder)
        {
            return ruleBuilder
                .NotEmpty().WithMessage(passwordRequired)
                .MinimumLength(minimumLength).WithMessage($"New passwords must be at least {minimumLength} characters.")
                .MaximumLength(maximumLength).WithMessage($"New password cannot be above {maximumLength} characters.")
                .Matches(@"(?=.*\p{Ll})").WithMessage("Password must contain at least one lowercase character.")
                .Matches(@"(?=.*\p{Lu})").WithMessage("Password must contain at least one uppercase character.")
                .Matches(@"(?=.*\d)").WithMessage("Password must contain at least one digit.");
        }
    }
}

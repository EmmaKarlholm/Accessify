namespace accessify_ai.Server.Presentation.Validators.Rules
{
    public class PasswordDefinition
    {
        public const int MinLength = 12;
        public static readonly string MinLengthLabel = $"Password must be at least {MinLength} characters";
        public static readonly string NewMinLengthLabel = $"New passwords must be at least {MinLength} characters";

        public const int MaxLength = 100;
        public static readonly string MaxLengthLabel = $"Password cannot be above {MaxLength} characters";
        public static readonly string NewMaxLengthLabel = $"New password cannot be above {MaxLength} characters";

        public const string PasswordRequired = "Password is required";
    }
}

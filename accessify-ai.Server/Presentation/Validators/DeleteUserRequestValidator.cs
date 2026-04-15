using accessify_ai.Server.Domain.DTOs.UserDtos.DeleteAccountRequestDtos;
using accessify_ai.Server.Presentation.Validators.Rules;
using FluentValidation;

namespace accessify_ai.Server.Presentation.Validators
{
    public class DeleteUserRequestValidator : AbstractValidator<DeleteUserRequest>
    {
        public DeleteUserRequestValidator()
        {
            RuleFor(x => x.password)
                .NotEmpty().WithMessage(PasswordDefinition.PasswordRequired)
                .MaximumLength(PasswordDefinition.MaxLength).WithMessage(PasswordDefinition.MaxLengthLabel);
        }
    }
}

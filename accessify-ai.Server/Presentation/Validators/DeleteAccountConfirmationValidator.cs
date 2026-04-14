using accessify_ai.Server.Domain.DTOs.UserDtos;
using accessify_ai.Server.Domain.DTOs.UserDtos.DeleteAccountConfirmationDtos;
using FluentValidation;

namespace accessify_ai.Server.Presentation.Validators
{
    public class DeleteAccountConfirmationValidator : AbstractValidator<DeleteAccountConfirmRequest>
    {
        public DeleteAccountConfirmationValidator()
        {
            RuleFor(x => x.UserId)
                .NotEmpty().WithMessage("User ID is required.");

            RuleFor(x => x.Token)
                .NotEmpty().WithMessage("Confirmation token is required.");
        }
    }
}
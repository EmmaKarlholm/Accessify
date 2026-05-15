using accessify_ai.Server.Domain.Entities;

namespace accessify_ai.Server.Domain.DTOs.ScannerDtos
{
    public record ScanIdResponseDto
    (
        Guid ScanId,
        bool IsCompleted
    );
}
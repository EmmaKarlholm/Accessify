using accessify_ai.Server.Domain.Entities;

namespace accessify_ai.Server.Domain.DTOs.ScannerDtos
{
    public record ScanUserResponseDto
    {
        public Guid ScanId { get; set; }
        public DateTime ScanDateTime { get; set; }
        public string BaseUrl { get; set; } = string.Empty;
        public ICollection<AxeResultDto> AxeResults { get; set; } = [];
    }
}
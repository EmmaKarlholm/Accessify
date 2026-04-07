using System.ComponentModel.DataAnnotations.Schema;

namespace AccessibilityEngine.Domain.ValueObjects
{
    [NotMapped]
    public class AxeCheck
    {
        public string Id { get; set; } = string.Empty;
        public string Impact { get; set; } = string.Empty;
        public string Message { get; set; } = string.Empty;
        public string Data { get; set; } = string.Empty; 
    }
}
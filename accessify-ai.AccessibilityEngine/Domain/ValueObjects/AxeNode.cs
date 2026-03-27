using System.ComponentModel.DataAnnotations.Schema;

namespace AccessibilityEngine.Domain.ValueObjects
{
    [NotMapped]
    public class AxeNode
    {
        public string Html { get; set; } = string.Empty;
        public string Impact { get; set; } = string.Empty;
        public List<string> Target  { get; set; } = new();

        public List<AxeCheck> Any { get; set; } = new();
        public List<AxeCheck> All { get; set; } = new();
        public List<AxeCheck> None { get; set; } = new();
    }
}
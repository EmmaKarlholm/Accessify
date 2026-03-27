namespace AccessibilityEngine.Domain.ValueObjects
{
    public class AxeNode
    {
        public string Html { get; set; } = string.Empty;
        public string Impact { get; set; } = string.Empty;
        public List<string> Target  { get; set; } = new();
    }
}
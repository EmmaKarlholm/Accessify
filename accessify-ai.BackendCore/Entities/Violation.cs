namespace accessify_ai.BackendCore.Entities
{
    public class Violation
    {
        public int Id { get; set; }
        public string Impact { get; set; } = string.Empty;
        public string Tags { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string Help { get; set; } = string.Empty;
        public string HelpUrl { get; set; } = string.Empty;

        //TODO: Nodes should NOT be a string and will be switched out later
        public string Nodes { get; set; } = string.Empty;

        public int ScanId { get; set; }
        public Scan Scan { get; set; } = null!;
    }
}

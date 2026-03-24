namespace accessify_ai.BackendCore.Entities
{
    public class Website
    {
        public int Id { get; set; }
        public string BaseUrl { get; set; } = string.Empty;

        public List<SubPage> SubPages { get; set; } = new List<SubPage>();
    }
}
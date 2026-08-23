namespace CareerPortal.API.Models
{
    public class Company
    {
        public int Id { get; set; }

        public string Name { get; set; } = string.Empty;

        public string Location { get; set; } = string.Empty;

        public List<Job> Jobs { get; set; } = new();
    }
}
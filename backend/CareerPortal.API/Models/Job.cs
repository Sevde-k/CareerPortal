namespace CareerPortal.API.Models
{
    public class Job
    {
        public int Id { get; set; }

        public string Title { get; set; } = string.Empty;

        public string Location { get; set; } = string.Empty;

        public decimal Salary { get; set; }

        public int CompanyId { get; set; }

        public Company? Company { get; set; }

        public List<Application> Applications { get; set; } = new();
    }
}
namespace CareerPortal.API.Models
{
    public class Application
    {
        public int Id { get; set; }

        public string ApplicantName { get; set; } = string.Empty;

        public string Email { get; set; } = string.Empty;

        public int JobId { get; set; }

        public Job? Job { get; set; }

        public string Status { get; set; } = "Pending";
    }
}
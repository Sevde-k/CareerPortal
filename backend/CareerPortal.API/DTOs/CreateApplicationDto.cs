namespace CareerPortal.API.DTOs
{
    public class CreateApplicationDto
    {
        public string ApplicantName { get; set; } = string.Empty;

        public string ApplicantEmail { get; set; } = string.Empty;

        public int JobId { get; set; }
    }
}
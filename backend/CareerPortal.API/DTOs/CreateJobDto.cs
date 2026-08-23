using System.ComponentModel.DataAnnotations;

namespace CareerPortal.API.DTOs;

public class CreateJobDto
{
    [Required(ErrorMessage = "Title is required.")]
    [StringLength(
        100,
        MinimumLength = 2,
        ErrorMessage = "Title must be between 2 and 100 characters."
    )]
    public string Title { get; set; } = string.Empty;

    [Required(ErrorMessage = "Location is required.")]
    [StringLength(
        100,
        ErrorMessage = "Location cannot exceed 100 characters."
    )]
    public string Location { get; set; } = string.Empty;

    [Range(
        0,
        10000000,
        ErrorMessage = "Salary must be 0 or greater."
    )]
    public decimal Salary { get; set; }

    [Range(
        1,
        int.MaxValue,
        ErrorMessage = "CompanyId must be greater than 0."
    )]
    public int CompanyId { get; set; }
}
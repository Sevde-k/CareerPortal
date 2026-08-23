using CareerPortal.API.Data;
using CareerPortal.API.DTOs;
using CareerPortal.API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace CareerPortal.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ApplicationsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ApplicationsController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetApplications()
        {
            var applications = await _context.Applications
                .Include(application => application.Job)
                .ToListAsync();

            return Ok(applications);
        }

        [HttpPost]
        public async Task<IActionResult> CreateApplication(CreateApplicationDto dto)
        {
            var jobExists = await _context.Jobs.AnyAsync(job => job.Id == dto.JobId);

            if (!jobExists)
            {
                return BadRequest("Selected job does not exist.");
            }

            var application = new Application
            {
                ApplicantName = dto.ApplicantName,
                Email = dto.ApplicantEmail,
                JobId = dto.JobId,
                Status = "Pending"
            };

            _context.Applications.Add(application);
            await _context.SaveChangesAsync();

            return Ok(application);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteApplication(int id)
        {
            var application = await _context.Applications.FindAsync(id);

            if (application == null)
            {
                return NotFound();
            }

            _context.Applications.Remove(application);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
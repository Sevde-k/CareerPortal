using CareerPortal.API.DTOs;
using CareerPortal.API.Models;
using CareerPortal.API.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CareerPortal.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class JobsController : ControllerBase
    {
        private readonly IJobService _jobService;

        public JobsController(IJobService jobService)
        {
            _jobService = jobService;
        }

        [HttpGet]
        public async Task<IActionResult> GetJobs()
        {
            var jobs = await _jobService.GetAllJobsAsync();

            var jobDtos = jobs.Select(job => new JobResponseDto
            {
                Id = job.Id,
                Title = job.Title,
                Location = job.Location,
                Salary = job.Salary,
                CompanyId = job.CompanyId,
                CompanyName = job.Company?.Name ?? string.Empty
            });

            return Ok(jobDtos);
        }

        [HttpPost]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> CreateJob(CreateJobDto createJobDto)
        {
            var job = new Job
            {
                Title = createJobDto.Title,
                Location = createJobDto.Location,
                Salary = createJobDto.Salary,
                CompanyId = createJobDto.CompanyId
            };

            var createdJob = await _jobService.CreateJobAsync(job);

            var createdJobDto = new JobResponseDto
            {
                Id = createdJob.Id,
                Title = createdJob.Title,
                Location = createdJob.Location,
                Salary = createdJob.Salary,
                CompanyId = createdJob.CompanyId,
                CompanyName = createdJob.Company?.Name ?? string.Empty
            };

            return Ok(createdJobDto);
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> DeleteJob(int id)
        {
            await _jobService.DeleteJobAsync(id);
            return NoContent();
        }
    }
}
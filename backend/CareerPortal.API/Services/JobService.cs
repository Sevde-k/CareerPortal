using CareerPortal.API.Models;
using CareerPortal.API.Repositories;

namespace CareerPortal.API.Services
{
    public class JobService : IJobService
    {
        private readonly IJobRepository _jobRepository;

        public JobService(IJobRepository jobRepository)
        {
            _jobRepository = jobRepository;
        }

        public async Task<List<Job>> GetAllJobsAsync()
        {
            return await _jobRepository.GetAllAsync();
        }

        public async Task<Job> CreateJobAsync(Job job)
        {
            if (job.Salary < 0)
            {
                throw new Exception("Salary cannot be negative.");
            }

            return await _jobRepository.AddAsync(job);
        }

        public async Task DeleteJobAsync(int id)
        {
            await _jobRepository.DeleteAsync(id);
        }
    }
}
using CareerPortal.API.Models;

namespace CareerPortal.API.Services
{
    public interface IJobService
    {
        Task<List<Job>> GetAllJobsAsync();

        Task<Job> CreateJobAsync(Job job);

        Task DeleteJobAsync(int id);
    }
}
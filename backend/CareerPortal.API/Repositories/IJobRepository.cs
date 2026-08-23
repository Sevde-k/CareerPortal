using CareerPortal.API.Models;

namespace CareerPortal.API.Repositories
{
    public interface IJobRepository
    {
        Task<List<Job>> GetAllAsync();

        Task<Job> AddAsync(Job job);

        Task DeleteAsync(int id);
    }
}
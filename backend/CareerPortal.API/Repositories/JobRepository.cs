using CareerPortal.API.Data;
using CareerPortal.API.Models;
using Microsoft.EntityFrameworkCore;

namespace CareerPortal.API.Repositories
{
    public class JobRepository : IJobRepository
    {
        private readonly AppDbContext _context;

        public JobRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<Job>> GetAllAsync()
        {
            return await _context.Jobs
                .Include(job => job.Company)
                .ToListAsync();
        }

        public async Task<Job?> GetByIdAsync(int id)
        {
            return await _context.Jobs
                .Include(job => job.Company)
                .FirstOrDefaultAsync(job => job.Id == id);
        }

        public async Task<Job> AddAsync(Job job)
        {
            _context.Jobs.Add(job);
            await _context.SaveChangesAsync();

            return job;
        }

        public async Task DeleteAsync(int id)
        {
            var job = await _context.Jobs.FindAsync(id);

            if (job == null)
            {
                return;
            }

            _context.Jobs.Remove(job);
            await _context.SaveChangesAsync();
        }
    }
}
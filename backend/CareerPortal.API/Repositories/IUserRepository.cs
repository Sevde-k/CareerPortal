using CareerPortal.API.Models;

namespace CareerPortal.API.Repositories
{
    public interface IUserRepository
    {
        Task<User?> GetByEmailAsync(string email);

        Task<User> AddAsync(User user);
    }
}

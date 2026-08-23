using CareerPortal.API.Models;

namespace CareerPortal.API.Services
{
    public interface IAuthService
    {
        Task<User> RegisterAsync(User user);

        Task<string?> LoginAsync(string email, string password);
    }
}
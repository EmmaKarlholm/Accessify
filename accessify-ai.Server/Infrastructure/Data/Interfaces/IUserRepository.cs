using accessify_ai.Server.Domain.Entities;

namespace accessify_ai.Infrastructure.Data.Interfaces
{
    public interface IUserRepository
    {
        Task<User> CreateUser(string name, string email, string password);
        Task<User> GetUserById(string userId);
        Task<User> GetUserByEmail(string email);
        Task<User> DeleteUserById(string userId);
        Task<User> UpdateUsernameById(string userId, string name);
        Task<User> UpdateUserEmailById(string userId, string email);
        Task<User> UpdateUserPasswordById(string userId, string password);
        Task<ICollection<User>> GetAllUsers();
        Task<ICollection<User>> GetUsersByName(string name);
    }
}
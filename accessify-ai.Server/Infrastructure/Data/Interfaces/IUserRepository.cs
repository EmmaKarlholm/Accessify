using accessify_ai.Server.Domain.Entities;

namespace accessify_ai.Infrastructure.Data.Interfaces
{
    public interface IUserRepository
    {
        // CREATE
        public Task<User> CreateUser(string username, string name, string email, string password);

        // READ
        public Task<User?> GetUserById(string userId);
        public Task<ICollection<User>> GetUsersByName(string name);
        public Task<User?> GetUserByEmail(string email);
        public Task<ICollection<User>> GetAllUsers();
        public Task<User?> GetUserByUsername(string username);

        // UPDATE
        public Task<User> UpdateUsernameById(string userId, string name);
        public Task<User> UpdateUserEmailById(string userId, string email);
        public Task<User> UpdateUserPasswordById(string userId, string password);

        // DELETE
        public Task<User> DeleteUserById(string userId);
    }
}
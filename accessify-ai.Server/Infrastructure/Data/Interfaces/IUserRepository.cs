using accessify_ai.Server.Domain.Entities;
using Microsoft.AspNetCore.Identity;

namespace accessify_ai.Infrastructure.Data.Interfaces
{
    public interface IUserRepository
    {
        // CREATE
        public Task<IdentityResult> CreateUser(User user, string password);

        // READ
        public Task<User?> GetUserById(string userId);
        public Task<ICollection<User>> GetUsersByName(string name);
        public Task<User?> GetUserByEmail(string email);
        public Task<ICollection<User>> GetUsersByEmailOrUsername(string name, string email);
        public Task<ICollection<User>> GetAllUsers();
        public Task<User?> GetUserByUsername(string username);

        // UPDATE
        public Task<User> UpdateUserFullname(User user, CancellationToken ct);
        public Task<IdentityResult> UpdateUserPassword(User user, string currentPassword, string newPassword);
        public Task<IdentityResult> UpdateUserUsername(User user, string username);
        public Task<IdentityResult> UpdateUserEmail(User user, string email);

        // DELETE
        public Task<User> DeleteUserById(string userId);
    }
}
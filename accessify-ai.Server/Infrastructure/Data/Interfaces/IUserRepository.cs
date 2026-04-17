using accessify_ai.Server.Domain.Entities;
using Microsoft.AspNetCore.Identity;

namespace accessify_ai.Infrastructure.Data.Interfaces
{
    public interface IUserRepository
    {
        // CREATE
        public Task<IdentityResult> CreateUser(User user, string password);

        // READ
        public Task<ICollection<User>> GetUsersByName(string name);
        public Task<ICollection<User>> GetAllUsers();

        // UPDATE
        public Task<User> UpdateUserFullname(User user, CancellationToken ct);

        // DELETE
        public Task<User> DeleteUserById(string userId);
    }
}
using accessify_ai.Infrastructure.Data.Interfaces;
using accessify_ai.Server.Domain.Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace accessify_ai.Infrastructure.Data.Repositories
{
    public class UserRepository : IUserRepository
    {
        private readonly ServerDbContext _dbContext;
        private readonly UserManager<User> _userManager;
        public UserRepository(ServerDbContext dbContext, UserManager<User> userManager)
        {
            _dbContext = dbContext;
            _userManager = userManager;
        }
        public async Task<IdentityResult> CreateUser(User user, string password)
        {
            IdentityResult result = await _userManager.CreateAsync(user, password);
            return result;
        }

        public async Task<User?> GetUserByUsername(string username)
        {
            return await _dbContext.Users.FirstOrDefaultAsync(u => u.UserName == username);
        }

        public async Task<ICollection<User>> GetUsersByEmailOrUsername(string username, string email)
        {
            return await _dbContext.Users.Where(u => u.UserName == username || u.Email == email).ToListAsync();
        }

        public async Task<User> DeleteUserById(string userId)
        {
            throw new NotImplementedException();
        }

        public async Task<ICollection<User>> GetAllUsers()
        {
            return await _dbContext.Users.ToListAsync();
        }

        public async Task<User?> GetUserByEmail(string email)
        {
            return await _dbContext.Users.FirstOrDefaultAsync(u => u.Email == email);
        }

        public async Task<User?> GetUserById(string userId)
        {
            return await _dbContext.Users.FindAsync(userId).AsTask();
        }

        public async Task<ICollection<User>> GetUsersByName(string name)
        {
            return await _dbContext.Users.Where(u => u.FullName.Contains(name)).ToListAsync();
        }

        public async Task<User> UpdateUserEmailById(string userId, string email)
        {
            throw new NotImplementedException();
        }

        public async Task<User> UpdateUsernameById(string userId, string name)
        {
            throw new NotImplementedException();
        }

        public async Task<User> UpdateUserPasswordById(string userId, string password)
        {
            throw new NotImplementedException();
        }
    }
}
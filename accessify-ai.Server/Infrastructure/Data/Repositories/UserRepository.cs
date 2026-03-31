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
        public async Task<User> CreateUser(string username, string name, string email, string password)
        {
            var newUser = new User
            {
                UserName = username,
                FullName = name,
                Email = email,
                PasswordHash = password
            };

            _dbContext.Users.Add(newUser);
            await _dbContext.SaveChangesAsync();
            return newUser;
        }

        public async Task<User?> GetUserByUsername(string username)
        {
            throw new NotImplementedException();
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
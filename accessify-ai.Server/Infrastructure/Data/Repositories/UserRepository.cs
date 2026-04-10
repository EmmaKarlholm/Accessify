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

        public async Task<User> DeleteUserById(string userId)
        {
            throw new NotImplementedException();
        }

        public async Task<ICollection<User>> GetAllUsers()
        {
            return await _dbContext.Users.ToListAsync();
        }

        public async Task<ICollection<User>> GetUsersByName(string name)
        {
            return await _dbContext.Users.Where(u => u.FullName.Contains(name)).ToListAsync();
        }

        public async Task<User> UpdateUserFullname(User user, CancellationToken ct)
        {
            _dbContext.Users.Update(user);
            await _dbContext.SaveChangesAsync(ct);
            return user;
        }
    }
}
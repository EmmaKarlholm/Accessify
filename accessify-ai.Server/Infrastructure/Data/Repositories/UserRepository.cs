using accessify_ai.Infrastructure.Data.Interfaces;
using accessify_ai.Server.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace accessify_ai.Infrastructure.Data.Repositories
{
    public class UserRepository : IUserRepository
    {
        private readonly ServerDbContext _dbContext;
        public UserRepository(ServerDbContext dbContext)
        {
            _dbContext = dbContext;
        }
        Task<User> IUserRepository.CreateUser(string name, string email, string password)
        {
            throw new NotImplementedException();
        }

        Task<User> IUserRepository.DeleteUserById(string userId)
        {
            throw new NotImplementedException();
        }

        Task<List<User>> IUserRepository.GetAllUsers()
        {
            return _dbContext.Users.ToListAsync();
        }

        Task<User?> IUserRepository.GetUserByEmail(string email)
        {
            return _dbContext.Users.FirstOrDefaultAsync(u => u.Email == email);
        }

        Task<User?> IUserRepository.GetUserById(string userId)
        {
            return _dbContext.Users.FindAsync(userId).AsTask();
        }

        Task<List<User>> IUserRepository.GetUsersByName(string name)
        {
            return _dbContext.Users.Where(u => u.FullName.Contains(name)).ToListAsync();
        }

        Task<User> IUserRepository.UpdateUserEmailById(string userId, string email)
        {
            throw new NotImplementedException();
        }

        Task<User> IUserRepository.UpdateUsernameById(string userId, string name)
        {
            throw new NotImplementedException();
        }

        Task<User> IUserRepository.UpdateUserPasswordById(string userId, string password)
        {
            throw new NotImplementedException();
        }
    }
}
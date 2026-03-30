using accessify_ai.Infrastructure.Data.Interfaces;
using accessify_ai.Server.Domain.Entities;

namespace accessify_ai.Infrastructure.Data.Repositories
{
    public class UserRepository : IUserRepository
    {
        private readonly ServerDbContext _dbContext;
        public UserRepository(ServerDbContext dbContext)
        {
            _dbContext = dbContext;
        }
        public Task<User> CreateUser(string username, string name, string email, string password)
        {
            throw new NotImplementedException();
        }

        public Task<User> GetUserByUsername(string username)
        {
            throw new NotImplementedException();
        }

        public Task<User> DeleteUserById(string userId)
        {
            throw new NotImplementedException();
        }

        public Task<ICollection<User>> GetAllUsers()
        {
            throw new NotImplementedException();
        }

        public Task<User> GetUserByEmail(string email)
        {
            throw new NotImplementedException();
        }

        public Task<User> GetUserById(string userId)
        {
            throw new NotImplementedException();
        }

        public Task<ICollection<User>> GetUsersByName(string name)
        {
            throw new NotImplementedException();
        }

        public Task<User> UpdateUserEmailById(string userId, string email)
        {
            throw new NotImplementedException();
        }

        public Task<User> UpdateUsernameById(string userId, string name)
        {
            throw new NotImplementedException();
        }

        public Task<User> UpdateUserPasswordById(string userId, string password)
        {
            throw new NotImplementedException();
        }
    }
}
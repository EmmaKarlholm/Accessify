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
        Task<User> IUserRepository.CreateUser(string name, string email, string password)
        {
            throw new NotImplementedException();
        }

        Task<User> IUserRepository.DeleteUserById(string userId)
        {
            throw new NotImplementedException();
        }

        Task<ICollection<User>> IUserRepository.GetAllUsers()
        {
            throw new NotImplementedException();
        }

        Task<User> IUserRepository.GetUserByEmail(string email)
        {
            throw new NotImplementedException();
        }

        Task<User> IUserRepository.GetUserById(string userId)
        {
            throw new NotImplementedException();
        }

        Task<ICollection<User>> IUserRepository.GetUsersByName(string name)
        {
            throw new NotImplementedException();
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
using Microsoft.EntityFrameworkCore;
using Rexsport.Domain.Entities;
using Rexsport.Domain.Interfaces;

namespace Rexsport.Infrastructure.Repositories {
	public class UserRepository : RepositoryBase<User>, IUserRepository {
		public UserRepository(DbContext dbContext) : base(dbContext) {
		}
	}
}

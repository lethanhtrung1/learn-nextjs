using Microsoft.EntityFrameworkCore;
using Rexsport.Domain.Entities;
using Rexsport.Domain.Interfaces;

namespace Rexsport.Infrastructure.Repositories {
	public class RoleRepository : RepositoryBase<Role>, IRoleRepository {
		public RoleRepository(DbContext dbContext) : base(dbContext) {
		}
	}
}

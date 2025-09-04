using Microsoft.EntityFrameworkCore;
using Rexsport.Domain.Entities;
using Rexsport.Domain.Interfaces;

namespace Rexsport.Infrastructure.Repositories {
	public class RefreshTokenRepository : RepositoryBase<RefreshToken>, IRefreshTokenRepository {
		public RefreshTokenRepository(DbContext dbContext) : base(dbContext) {
		}
	}
}

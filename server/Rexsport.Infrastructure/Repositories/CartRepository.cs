using Microsoft.EntityFrameworkCore;
using Rexsport.Domain.Entities;
using Rexsport.Domain.Interfaces;

namespace Rexsport.Infrastructure.Repositories {
	public class CartRepository : RepositoryBase<Cart>, ICartRepository {
		public CartRepository(DbContext dbContext) : base(dbContext) {
		}
	}
}

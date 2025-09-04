using Microsoft.EntityFrameworkCore;
using Rexsport.Domain.Entities;
using Rexsport.Domain.Interfaces;

namespace Rexsport.Infrastructure.Repositories {
	public class OrderRepository : RepositoryBase<Order>, IOrderRepository {
		public OrderRepository(DbContext dbContext) : base(dbContext) {
		}
	}
}

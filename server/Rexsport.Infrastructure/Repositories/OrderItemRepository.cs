using Microsoft.EntityFrameworkCore;
using Rexsport.Domain.Entities;
using Rexsport.Domain.Interfaces;

namespace Rexsport.Infrastructure.Repositories {
	public class OrderItemRepository : RepositoryBase<OrderItem>, IOrderItemRepository {
		public OrderItemRepository(DbContext dbContext) : base(dbContext) {
		}
	}
}

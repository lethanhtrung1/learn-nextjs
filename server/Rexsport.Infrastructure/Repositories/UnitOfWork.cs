using Rexsport.Domain.Interfaces;
using Rexsport.Infrastructure.Data;

namespace Rexsport.Infrastructure.Repositories {
	public class UnitOfWork : IUnitOfWork {
		private readonly AppDbContext _dbContext;

		public IProductRepository Products { get; set; }
		public IRefreshTokenRepository RefreshTokens { get; set; }
		public IUserRepository Users { get; set; }
		public IRoleRepository Roles { get; set; }
		public ICartRepository Carts { get; set; }
		public IOrderRepository Orders { get; set; }
		public IOrderItemRepository OrderItems { get; set; }

		public UnitOfWork(AppDbContext dbContext) {
			_dbContext = dbContext;
			Products = new ProductRepository(_dbContext);
			RefreshTokens = new RefreshTokenRepository(_dbContext);
			Users = new UserRepository(_dbContext);
			Roles = new RoleRepository(_dbContext);
			Carts = new CartRepository(_dbContext);
			Orders = new OrderRepository(_dbContext);
			OrderItems = new OrderItemRepository(_dbContext);
		}

		public async Task SaveChangeAsync() {
			await _dbContext.SaveChangesAsync();
		}

		public void Dispose() {
			_dbContext.Dispose();
		}
	}
}

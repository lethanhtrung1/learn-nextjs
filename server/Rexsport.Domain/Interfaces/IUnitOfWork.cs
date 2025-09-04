namespace Rexsport.Domain.Interfaces {
	public interface IUnitOfWork : IDisposable {
		IProductRepository Products { get; set; }
		IUserRepository Users { get; set; }
		IRoleRepository Roles { get; set; }
		IRefreshTokenRepository RefreshTokens { get; set; }
		ICartRepository Carts { get; set; }
		IOrderRepository Orders { get; set; }
		IOrderItemRepository OrderItems { get; set; }
		Task SaveChangeAsync();
	}
}

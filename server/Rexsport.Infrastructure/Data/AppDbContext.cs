using Microsoft.EntityFrameworkCore;
using Rexsport.Domain.Entities;

namespace Rexsport.Infrastructure.Data {
	public class AppDbContext : DbContext {
		public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

		public virtual DbSet<Product> Products { get; set; }
		public virtual DbSet<User> Users { get; set; }
		public virtual DbSet<RefreshToken> RefreshTokens { get; set; }
		public virtual DbSet<Role> Roles { get; set; }
		public virtual DbSet<Cart> Carts{ get; set; }
		public virtual DbSet<Order> Orders { get; set; }
		public virtual DbSet<OrderItem> OrderItems { get; set; }
	}
}

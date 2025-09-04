using Microsoft.EntityFrameworkCore;
using Rexsport.Domain.Entities;
using Rexsport.Domain.Interfaces;

namespace Rexsport.Infrastructure.Repositories {
	public class ProductRepository : RepositoryBase<Product>, IProductRepository {
		public ProductRepository(DbContext dbContext) : base(dbContext) {
		}
	}
}

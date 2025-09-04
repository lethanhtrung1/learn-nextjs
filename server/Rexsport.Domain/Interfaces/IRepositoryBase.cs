using Microsoft.EntityFrameworkCore.Storage;
using Rexsport.Domain.Entities;
using System.Linq.Expressions;

namespace Rexsport.Domain.Interfaces {
	public interface IRepositoryBase<T> where T : BaseEntity {
		Task AddAsync(T entity);
		Task AddRangeAsync(IEnumerable<T> entities);
		Task UpdateAsync(T entity);
		Task RemoveAsync(T entity);
		Task RemoveRangeAsync(IEnumerable<T> entities);
		Task<T> GetAsync(Expression<Func<T, bool>> predicate);
		Task<T> GetAsync(Expression<Func<T, bool>> predicate, string? includeProperties = null, bool tracked = false);
		Task<IEnumerable<T>> GetListAsync(Expression<Func<T, bool>>? predicate = null, string? includeProperties = null, bool tracked = false);
		Task<(IEnumerable<T>, int)> GetPagingAsync(Expression<Func<T, bool>>? predicate = null,
			int pageNumber = 1, int pageSize = 10, string? includeProperties = null, bool tracked = false);
		Task<IDbContextTransaction> BeginTransactionAsync();
		Task EndTransactionAsync();
		Task RollBackTransactionAsync();
	}
}

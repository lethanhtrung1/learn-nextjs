using Microsoft.EntityFrameworkCore;

namespace Rexsport.Application.Shared {
	public class PagedResult<T> {
		public const int MaxPageSize = 100;
		public const int DefaultPageSize = 10;
		public const int DefaultPageIndex = 1;

		private PagedResult(List<T> items, int totalCount, int pageIndex, int pageSize) {
			Items = items;
			TotalCount = totalCount;
			PageIndex = pageIndex;
			PageSize = pageSize;
			//TotalPages = (int)Math.Ceiling(totalCount / (double)pageSize);
		}

		public List<T> Items { get; }
		public int TotalCount { get; }
		public int PageIndex { get; }
		public int PageSize { get; }
		//public int TotalPages { get; }

		//public bool HasNextPage => (PageIndex * PageSize) < TotalCount;
		//public bool HasPreviousPage => PageIndex > 1;

		public static async Task<PagedResult<T>> CreateAsync(IQueryable<T> query, int pageIndex, int pageSize) {
			pageIndex = pageIndex < 1 ? DefaultPageIndex : pageIndex;
			pageSize = pageSize < 1 ? DefaultPageSize : pageSize > MaxPageSize ? MaxPageSize : pageSize;
			var totalCount = await query.CountAsync();
			var items = await query.Skip((pageIndex - 1) * pageSize).Take(pageSize).ToListAsync();
			return new(items, totalCount, pageIndex, pageSize);
		}

		public static PagedResult<T> Create(List<T> query, int pageIndex, int pageSize, int totalCount) {
			return new(query, totalCount, pageIndex, pageSize);
		}
	}
}

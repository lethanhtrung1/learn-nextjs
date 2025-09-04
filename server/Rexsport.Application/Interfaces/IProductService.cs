using Rexsport.Application.Dto.Requests.Product;
using Rexsport.Application.Dto.Responses;
using Rexsport.Application.Shared;

namespace Rexsport.Application.Interfaces {
	public interface IProductService {
		public Task<Result<ProductResponse>> GetProductByIdAsync(string id);
		public Task<Result<PagedResult<ProductResponse>>> GetProductsAsync(int pageIndex, int pageSize);
		public Task<Result<ProductResponse>> CreateProductAsync(CreateProductRequest product);
		public Task<Result<ProductResponse>> UpdateProductAsync(string id, UpdateProductRequest product);
		public Task<Result<bool>> DeleteProductAsync(string id);
		public Task<Result<List<ProductResponse>>> GetAllProductsAsync();
	}
}

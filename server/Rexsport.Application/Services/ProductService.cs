using Rexsport.Application.Dto.Requests.Product;
using Rexsport.Application.Dto.Responses;
using Rexsport.Application.Interfaces;
using Rexsport.Application.Mapping;
using Rexsport.Application.Shared;
using Rexsport.Domain.Interfaces;

namespace Rexsport.Application.Services {
	public class ProductService : IProductService {
		private readonly IUnitOfWork _unitOfWork;

		public ProductService(IUnitOfWork unitOfWork) {
			_unitOfWork = unitOfWork;
		}

		public async Task<Result<ProductResponse>> CreateProductAsync(CreateProductRequest product) {
			try {
				var productToDb = product.ToEntity();

				if (productToDb == null) {
					return Result<ProductResponse>.FailureResult("Product mapping failed");
				}

				await _unitOfWork.Products.AddAsync(productToDb);
				await _unitOfWork.SaveChangeAsync();

				return Result<ProductResponse>.SuccessResult(productToDb.ToDto(), "Create product success");
			} catch (Exception ex) {
				return Result<ProductResponse>.FailureResult($"An error occurred while creating the product: {ex.Message}");
			}
		}

		public async Task<Result<bool>> DeleteProductAsync(string id) {
			try {
				var product = await _unitOfWork.Products.GetAsync(x => x.Id == id && !x.IsDeleted);

				if (product == null) {
					return Result<bool>.FailureResult("Product not found");
				}

				product.IsDeleted = true;
				await _unitOfWork.Products.UpdateAsync(product);
				await _unitOfWork.SaveChangeAsync();

				return Result<bool>.SuccessResult(true, $"Product with id: {id} deleted successfully");
			} catch (Exception ex) {
				return Result<bool>.FailureResult($"An error occurred while deleting the product: {ex.Message}");
			}
		}

		public async Task<Result<List<ProductResponse>>> GetAllProductsAsync() {
			var products = await _unitOfWork.Products.GetListAsync(x => !x.IsDeleted, tracked: false);

			var productsDto = products.ToDtoList();

			return Result<List<ProductResponse>>.SuccessResult(productsDto, "Retrieve all products success");
		}

		public async Task<Result<ProductResponse>> GetProductByIdAsync(string id) {
			try {
				var product = await _unitOfWork.Products.GetAsync(x => x.Id == id && !x.IsDeleted, tracked: false);
				if (product == null) {
					return Result<ProductResponse>.FailureResult("Product not found");
				}

				return Result<ProductResponse>.SuccessResult(product.ToDto(), $"Retrieve product with id: {id} success");
			} catch (Exception ex) {
				return Result<ProductResponse>.FailureResult($"An error occurred while retrieving the product: {ex.Message}");
			}
		}

		public async Task<Result<PagedResult<ProductResponse>>> GetProductsAsync(int pageIndex, int pageSize) {
			try {
				var products = await _unitOfWork.Products.GetPagingAsync(x => !x.IsDeleted, pageNumber: pageIndex, pageSize: pageSize, tracked: false);

				var productDtos = products.Item1.ToDtoList();

				return Result<PagedResult<ProductResponse>>.SuccessResult(
					PagedResult<ProductResponse>.Create(productDtos, pageIndex, pageSize, products.Item2),
					"Retrieve products success"
				);
			} catch (Exception ex) {
				return Result<PagedResult<ProductResponse>>.FailureResult($"An error occurred while retrieving products: {ex.Message}");
			}
		}

		public async Task<Result<ProductResponse>> UpdateProductAsync(string id, UpdateProductRequest product) {
			var productFromDb = await _unitOfWork.Products.GetAsync(x => x.Id == id);
			if(productFromDb is null) {
				return Result<ProductResponse>.FailureResult("Product not found");
			}

			productFromDb.Name = product.Name;
			productFromDb.Stock = product.Stock;
			productFromDb.Price = product.Price;
			productFromDb.Description = product.Description;
			productFromDb.ImageUrl = product.ImageUrl;

			await _unitOfWork.Products.UpdateAsync(productFromDb);
			await _unitOfWork.SaveChangeAsync();

			var response = productFromDb.ToDto();

			return Result<ProductResponse>.SuccessResult(response, "Product updated successfull");
		}
	}
}

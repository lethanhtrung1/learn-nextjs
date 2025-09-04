using Rexsport.Application.Dto.Requests.Product;
using Rexsport.Application.Dto.Responses;
using Rexsport.Domain.Entities;

namespace Rexsport.Application.Mapping {
	public static class ProductMapping {
		public static ProductResponse ToDto(this Product product) {
			return new ProductResponse {
				Id = product.Id,
				Name = product.Name,
				Price = product.Price,
				Description = product.Description,
				Stock = product.Stock,
				ImageUrl = product.ImageUrl,
				IsDeleted = product.IsDeleted
			};
		}

		public static Product ToEntity(this CreateProductRequest productResponse) {
			return new Product {
				Id = Guid.NewGuid().ToString(),
				Name = productResponse.Name,
				Price = productResponse.Price,
				Description = productResponse.Description,
				Stock = productResponse.Stock,
				ImageUrl = productResponse.ImageUrl,
				IsDeleted = false
			};
		}

		public static List<ProductResponse> ToDtoList(this IEnumerable<Product> products) {
			return products.Select(p => p.ToDto()).ToList();
		}
	}
}

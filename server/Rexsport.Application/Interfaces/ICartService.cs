using Rexsport.Application.Dto.Requests.Cart;
using Rexsport.Application.Dto.Responses;
using Rexsport.Application.Shared;

namespace Rexsport.Application.Interfaces {
	public interface ICartService {
		Task<Result<CartResponse>> GetCartByUserIdAsync(string userId);
		Task<Result<bool>> AddItemToCartAsync(AddItemToCartRequest request);
		Task<Result<CartResponse>> PlusAsync(UpdateCartItemRequest request);
		Task<Result<CartResponse>> MinusAsync(UpdateCartItemRequest request);
		Task<Result<CartResponse>> RemoveCartItemAsync(RemoveCartItemRequest request);
	}
}

using Rexsport.Application.Dto.Requests.Cart;
using Rexsport.Application.Dto.Responses;
using Rexsport.Application.Interfaces;
using Rexsport.Application.Shared;
using Rexsport.Domain.Entities;
using Rexsport.Domain.Interfaces;

namespace Rexsport.Application.Services {
	public class CartService : ICartService {
		private readonly IUnitOfWork _unitOfWork;

		public CartService(IUnitOfWork unitOfWork) {
			_unitOfWork = unitOfWork;
		}

		public async Task<Result<bool>> AddItemToCartAsync(AddItemToCartRequest request) {
			var checkUser = await _unitOfWork.Users.GetAsync(x => x.Id == request.UserId, tracked: false);
			if (checkUser == null) {
				return Result<bool>.FailureResult("User not found");
			}
			var checkProduct = await _unitOfWork.Products.GetAsync(x => x.Id == request.ProductId, tracked: false);
			if (checkProduct == null) {
				return Result<bool>.FailureResult("Product not found");
			}
			if (checkProduct.Stock < request.Quantity) {
				return Result<bool>.FailureResult("Insufficient stock");
			}

			var checkProductInCart = await _unitOfWork.Carts.GetAsync(x => x.ProductId == request.ProductId);
			if (checkProductInCart is not null) {
				checkProductInCart.Quantity += 1;
				await _unitOfWork.Carts.UpdateAsync(checkProductInCart);
				await _unitOfWork.SaveChangeAsync();
			} else {
				var cartToDb = new Cart {
					Id = Guid.NewGuid().ToString(),
					UserId = request.UserId,
					ProductId = request.ProductId,
					Quantity = request.Quantity,
					CreatedAt = DateTime.UtcNow,
				};

				await _unitOfWork.Carts.AddAsync(cartToDb);
				await _unitOfWork.SaveChangeAsync();
			}

			return Result<bool>.SuccessResult(true, "Item added to cart successfully");
		}

		public async Task<Result<CartResponse>> GetCartByUserIdAsync(string userId) {
			var cartItem = await _unitOfWork.Carts.GetListAsync(x => x.UserId == userId, includeProperties: "Product", tracked: false);
			if (cartItem == null || !cartItem.Any()) {
				var response = new CartResponse {
					UserId = userId,
					TotalPrice = 0,
					Items = new List<CartItemResponse>()
				};
				return Result<CartResponse>.SuccessResult(response, "Cart is empty");
			}

			var totalPrice = cartItem.Sum(x => x.Product.Price * x.Quantity);
			var cartResponse = new CartResponse {
				UserId = userId,
				TotalPrice = totalPrice,
				Items = cartItem.Select(x => new CartItemResponse {
					ProductId = x.ProductId,
					ProductName = x.Product.Name,
					Price = x.Product.Price,
					Quantity = x.Quantity
				}).ToList()
			};

			return Result<CartResponse>.SuccessResult(cartResponse);
		}

		public async Task<Result<CartResponse>> MinusAsync(UpdateCartItemRequest request) {
			// Get cart item & check
			var cartItem = await _unitOfWork.Carts.GetAsync(x => x.UserId == request.UserId && x.ProductId == request.ProductId);
			if (cartItem == null) {
				return Result<CartResponse>.FailureResult("Cart is empty");
			}

			// Update quantity
			if (cartItem.Quantity > 1) {
				cartItem.Quantity -= 1;
				await _unitOfWork.Carts.UpdateAsync(cartItem);
				await _unitOfWork.SaveChangeAsync();
			} else {
				await _unitOfWork.Carts.RemoveAsync(cartItem);
				await _unitOfWork.SaveChangeAsync();
			}

			// Reposne cart
			var cartItems = await _unitOfWork.Carts.GetListAsync(x => x.UserId == request.UserId, includeProperties: "Product", tracked: false);

			var totalPrice = cartItems.Sum(x => x.Product.Price * x.Quantity);
			var cartResponse = new CartResponse {
				UserId = request.UserId,
				TotalPrice = totalPrice,
				Items = cartItems.Select(x => new CartItemResponse {
					ProductId = x.ProductId,
					ProductName = x.Product.Name,
					Price = x.Product.Price,
					Quantity = x.Quantity
				}).ToList()
			};

			return Result<CartResponse>.SuccessResult(cartResponse);
		}

		public async Task<Result<CartResponse>> PlusAsync(UpdateCartItemRequest request) {
			// Get cart item & check
			var cartItem = await _unitOfWork.Carts.GetAsync(x => x.UserId == request.UserId && x.ProductId == request.ProductId);
			if (cartItem == null) {
				return Result<CartResponse>.FailureResult("Cart is empty");
			}

			// Update quantity
			cartItem.Quantity += 1;
			await _unitOfWork.Carts.UpdateAsync(cartItem);
			await _unitOfWork.SaveChangeAsync();

			// Reposne cart
			var cartItems = await _unitOfWork.Carts.GetListAsync(x => x.UserId == request.UserId, includeProperties: "Product", tracked: false);

			var totalPrice = cartItems.Sum(x => x.Product.Price * x.Quantity);
			var cartResponse = new CartResponse {
				UserId = request.UserId,
				TotalPrice = totalPrice,
				Items = cartItems.Select(x => new CartItemResponse {
					ProductId = x.ProductId,
					ProductName = x.Product.Name,
					Price = x.Product.Price,
					Quantity = x.Quantity
				}).ToList()
			};

			return Result<CartResponse>.SuccessResult(cartResponse);
		}

		public async Task<Result<CartResponse>> RemoveCartItemAsync(RemoveCartItemRequest request) {
			var cartItem = await _unitOfWork.Carts.GetAsync(x => x.UserId == request.UserId && x.ProductId == request.ProductId);
			if (cartItem == null) {
				return Result<CartResponse>.FailureResult("Cart is empty");
			}
			await _unitOfWork.Carts.RemoveAsync(cartItem);
			await _unitOfWork.SaveChangeAsync();

			var cartItems = await _unitOfWork.Carts.GetListAsync(x => x.UserId == request.UserId, includeProperties: "Product", tracked: false);

			var totalPrice = cartItems.Sum(x => x.Product.Price * x.Quantity);
			var cartResponse = new CartResponse {
				UserId = request.UserId,
				TotalPrice = totalPrice,
				Items = cartItems.Select(x => new CartItemResponse {
					ProductId = x.ProductId,
					ProductName = x.Product.Name,
					Price = x.Product.Price,
					Quantity = x.Quantity
				}).ToList()
			};

			return Result<CartResponse>.SuccessResult(cartResponse);
		}


	}
}

using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Rexsport.Application.Dto.Requests.Cart;
using Rexsport.Application.Interfaces;

namespace Rexsport.WebApi.Controllers {
	[Authorize]
	[Route("api/cart")]
	[ApiController]
	public class CartController : ControllerBase {
		private readonly ICartService _cartService;

		public CartController(ICartService cartService) {
			_cartService = cartService;
		}

		[HttpGet("{userId}")]
		public async Task<IActionResult> GetCartByUserId(string userId) {
			var result = await _cartService.GetCartByUserIdAsync(userId);
			if (!result.Success) {
				return NotFound(result);
			}
			return Ok(result);
		}

		[HttpPost]
		public async Task<IActionResult> AddItemToCart([FromBody] AddItemToCartRequest request) {
			var result = await _cartService.AddItemToCartAsync(request);
			if (!result.Success) {
				return BadRequest(result);
			}
			return Ok(result);
		}

		[HttpPut("plus")]
		public async Task<IActionResult> Plus([FromBody] UpdateCartItemRequest request) {
			var result = await _cartService.PlusAsync(request);
			if (!result.Success) {
				return BadRequest(result);
			}
			return Ok(result);
		}

		[HttpPut("minus")]
		public async Task<IActionResult> Minus([FromBody] UpdateCartItemRequest request) {
			var result = await _cartService.MinusAsync(request);
			if (!result.Success) {
				return BadRequest(result);
			}
			return Ok(result);
		}

		[HttpDelete]	
		public async Task<IActionResult> RemoveCartItem([FromQuery] string userId, string productId) {
			var request = new RemoveCartItemRequest {
				UserId = userId,
				ProductId = productId
			};
			var result = await _cartService.RemoveCartItemAsync(request);
			if (!result.Success) {
				return BadRequest(result);
			}
			return Ok(result);
		}
	}
}

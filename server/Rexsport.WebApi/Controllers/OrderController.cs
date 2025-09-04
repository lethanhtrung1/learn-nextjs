using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Rexsport.Application.Dto.Requests.Order;
using Rexsport.Application.Interfaces;

namespace Rexsport.WebApi.Controllers {
	[Authorize]
	[Route("api/order")]
	[ApiController]
	public class OrderController : ControllerBase {
		private readonly IOrderService _orderService;

		public OrderController(IOrderService orderService) {
			_orderService = orderService;
		}
		[Authorize]
		[HttpGet("{orderId}")]
		public async Task<IActionResult> GetOrderById(string orderId) {
			var result = await _orderService.GetOrderById(orderId);
			if (!result.Success) {
				return BadRequest(result);
			}
			return Ok(result);
		}

		[HttpPost]
		public async Task<IActionResult> CreateOrder([FromBody] CreateOrderRequest request) {
			var result = await _orderService.CreateOrder(request);
			if (!result.Success) {
				return BadRequest(result);
			}
			return Ok(result);
		}

		[HttpGet("list/{userId}")]
		public async Task<IActionResult> GetOrdersByUserId(string userId) {
			var result = await _orderService.GetOrdersByUserId(userId);
			if (!result.Success) {
				return BadRequest(result);
			}
			return Ok(result);
		}

		[HttpPut]
		public async Task<IActionResult> UpdateOrder([FromBody] UpdateOrderStatusRequest request) {
			var result = await _orderService.UpdateStatusOrder(request);
			if (!result.Success) {
				return BadRequest(result);
			}
			return Ok(result);
		}

		[HttpGet("paging")]
		public async Task<IActionResult> GetAllOrders([FromQuery] int pageIndex = 1, [FromQuery] int pageSize = 10) {
			var result = await _orderService.GetAllOrders(pageIndex, pageSize);
			if (!result.Success) {
				return BadRequest(result);
			}
			return Ok(result);
		}
	}
}

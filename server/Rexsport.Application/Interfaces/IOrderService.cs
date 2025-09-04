using Rexsport.Application.Dto.Requests.Order;
using Rexsport.Application.Dto.Responses;
using Rexsport.Application.Shared;

namespace Rexsport.Application.Interfaces {
	public interface IOrderService {
		Task<Result<OrderResponse>> CreateOrder(CreateOrderRequest request);
		Task<Result<List<OrderResponse>>> GetOrdersByUserId(string userId);
		Task<Result<OrderResponse>> GetOrderById(string orderId);
		Task<Result<OrderResponse>> UpdateStatusOrder(UpdateOrderStatusRequest request);
		Task<Result<PagedResult<OrderResponse>>> GetAllOrders(int pageNumber, int pageSize);
		Task<Result<OrderResponse>> GetOrderDetail(string orderId);
	}
}

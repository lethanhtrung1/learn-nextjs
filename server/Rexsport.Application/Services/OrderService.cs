using Rexsport.Application.Dto.Requests.Order;
using Rexsport.Application.Dto.Responses;
using Rexsport.Application.Interfaces;
using Rexsport.Application.Shared;
using Rexsport.Domain.Entities;
using Rexsport.Domain.Interfaces;

namespace Rexsport.Application.Services {
	public class OrderService : IOrderService {
		private readonly IUnitOfWork _unitOfWork;

		public OrderService(IUnitOfWork unitOfWork) {
			_unitOfWork = unitOfWork;
		}

		public async Task<Result<OrderResponse>> CreateOrder(CreateOrderRequest request) {
			try {
				var cartItems = await _unitOfWork.Carts.GetListAsync(
					x => x.UserId == request.UserId,
					includeProperties: "Product,User",
					tracked: true);

				if (cartItems == null || !cartItems.Any()) {
					return Result<OrderResponse>.FailureResult("Cart is empty");
				}

				var now = DateTime.UtcNow;
				var orderId = Guid.NewGuid().ToString();
				var orderItems = new List<OrderItem>();
				decimal totalPrice = 0;

				// Handle cartItem
				foreach (var cart in cartItems) {
					var product = cart.Product;

					// check stock
					if (product.Stock < cart.Quantity) {
						return Result<OrderResponse>.FailureResult(
							$"Product '{product.Name}' is out of stock"
						);
					}

					product.Stock -= cart.Quantity;

					// Create orderItem
					orderItems.Add(new OrderItem {
						Id = Guid.NewGuid().ToString(),
						OrderId = orderId,
						ProductId = cart.ProductId,
						Quantity = cart.Quantity,
						Price = product.Price
					});
					totalPrice += product.Price * cart.Quantity;
				}

				var order = new Order {
					Id = orderId,
					UserId = request.UserId,
					OrderDate = now,
					TotalAmount = totalPrice,
					Status = "Pending",
					Phone = request.Phone,
					ShippingAddress = request.ShippingAddress,
				};

				await _unitOfWork.Orders.BeginTransactionAsync();
				await _unitOfWork.Orders.AddAsync(order);
				await _unitOfWork.OrderItems.AddRangeAsync(orderItems);
				// Remove item in cart
				await _unitOfWork.Carts.RemoveRangeAsync(cartItems);
				await _unitOfWork.SaveChangeAsync();
				await _unitOfWork.Orders.EndTransactionAsync();


				// Build response
				var orderResponse = new OrderResponse {
					Id = order.Id,
					UserId = request.UserId,
					Username = cartItems.First().User?.Username ?? string.Empty,
					OrderDate = now,
					OrderStatus = order.Status,
					PaymentMethod = "COD",
					ShippingAddress = order.ShippingAddress,
					TotalPrice = order.TotalAmount,
					Items = orderItems.Select(x => new OrderItemResponse {
						ProductId = x.ProductId,
						ProductName = cartItems.First(c => c.ProductId == x.ProductId).Product.Name,
						Price = x.Price,
						Quantity = x.Quantity
					}).ToList()
				};

				return Result<OrderResponse>.SuccessResult(orderResponse, "Create order successfully");
			} catch (Exception ex) {
				await _unitOfWork.Orders.RollBackTransactionAsync();
				return Result<OrderResponse>.FailureResult($"Internal server error: {ex.Message}");
			}
		}

		public async Task<Result<PagedResult<OrderResponse>>> GetAllOrders(int pageNumber, int pageSize) {
			var orders = await _unitOfWork.Orders.GetPagingAsync
				(includeProperties: "User", pageNumber: pageNumber, pageSize: pageSize, tracked: false);

			if (orders.Item2 == 0) {
				return Result<PagedResult<OrderResponse>>.SuccessResult(
					PagedResult<OrderResponse>.Create(new List<OrderResponse>(), pageNumber, pageSize, orders.Item2),
					"No orders found");
			}

			var response = orders.Item1.Select(x => new OrderResponse {
				Id = x.Id,
				UserId = x.UserId,
				Username = x?.User.Username ?? string.Empty,
				OrderDate = x.OrderDate,
				OrderStatus = x.Status,
				TotalPrice = x.TotalAmount,
				Phone = x.Phone,
				ShippingAddress = x.ShippingAddress,
				PaymentMethod = "COD",
				Items = new List<OrderItemResponse>()
			}).ToList();

			return Result<PagedResult<OrderResponse>>.SuccessResult(
				PagedResult<OrderResponse>.Create(response, pageNumber, pageSize, orders.Item2),
				"Retrieve all orders successfully"
			);
		}

		public async Task<Result<OrderResponse>> GetOrderById(string orderId) {
			var order = await _unitOfWork.Orders.GetAsync(x => x.Id == orderId, includeProperties: "User", tracked: false);
			if (order == null) {
				return Result<OrderResponse>.SuccessResult(new OrderResponse(), "Order not found");
			}

			var orderItems = await _unitOfWork.OrderItems
				.GetListAsync(x => x.OrderId == order.Id, includeProperties: "Product", tracked: false);

			var response = new OrderResponse {
				Id = order.Id,
				UserId = order.UserId,
				Username = order.User.Username,
				OrderDate = DateTime.UtcNow,
				OrderStatus = order.Status,
				TotalPrice = order.TotalAmount,
				Phone = order.Phone,
				ShippingAddress = order.ShippingAddress,
				PaymentMethod = "COD",
				Items = orderItems.Select(x => new OrderItemResponse {
					ProductId = x.ProductId,
					ProductName = x.Product.Name,
					Price = x.Price,
					Quantity = x.Quantity
				}).ToList()
			};

			return Result<OrderResponse>.SuccessResult(response, $"Retrieve order with id: {orderId} success");
		}

		public Task<Result<OrderResponse>> GetOrderDetail(string orderId) {
			throw new NotImplementedException();
		}

		public async Task<Result<List<OrderResponse>>> GetOrdersByUserId(string userId) {
			var user = await _unitOfWork.Users.GetAsync(x => x.Id == userId, tracked: false);

			if (user == null) {
				return Result<List<OrderResponse>>.FailureResult("User not found");
			}

			var orders = await _unitOfWork.Orders.GetListAsync(x => x.UserId == userId, tracked: false);

			if (orders == null || !orders.Any()) {
				return Result<List<OrderResponse>>.SuccessResult(new List<OrderResponse>(), "No orders found");
			}

			var response = orders.Select(x => new OrderResponse {
				Id = x.Id,
				UserId = x.UserId,
				Username = user.Username,
				OrderDate = DateTime.UtcNow,
				OrderStatus = x.Status,
				TotalPrice = x.TotalAmount,
				Phone = x.Phone,
				ShippingAddress = x.ShippingAddress,
				PaymentMethod = "COD",
				Items = new List<OrderItemResponse>()
			}).ToList();

			return Result<List<OrderResponse>>.SuccessResult(response, $"Retrieve order by urderId: {userId} successfull");
		}

		public async Task<Result<OrderResponse>> UpdateStatusOrder(UpdateOrderStatusRequest request) {
			var order = await _unitOfWork.Orders.GetAsync(x => x.Id == request.OrderId, includeProperties: "User");
			if (order == null) {
				return Result<OrderResponse>.FailureResult("Order not found");
			}

			order.Status = request.Status;
			await _unitOfWork.Orders.UpdateAsync(order);
			await _unitOfWork.SaveChangeAsync();

			var orderItems = await _unitOfWork.OrderItems
				.GetListAsync(x => x.OrderId == order.Id, includeProperties: "Product", tracked: false);

			var response = new OrderResponse {
				Id = order.Id,
				UserId = order.UserId,
				Username = order.User.Username,
				OrderDate = DateTime.UtcNow,
				OrderStatus = order.Status,
				TotalPrice = order.TotalAmount,
				Phone = order.Phone,
				ShippingAddress = order.ShippingAddress,
				PaymentMethod = "COD",
				Items = orderItems.Select(x => new OrderItemResponse {
					ProductId = x.ProductId,
					ProductName = x.Product.Name,
					Price = x.Price,
					Quantity = x.Quantity
				}).ToList()
			};

			return Result<OrderResponse>.SuccessResult(response, "Updated successfull");
		}
	}
}

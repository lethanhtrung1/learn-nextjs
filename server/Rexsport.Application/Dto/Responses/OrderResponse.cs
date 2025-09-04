namespace Rexsport.Application.Dto.Responses {
	public class OrderResponse {
		public string Id { get; set; }
		public string UserId { get; set; }
		public string Username { get; set; }
		public DateTime OrderDate { get; set; }
		public string OrderStatus { get; set; }
		public decimal TotalPrice { get; set; }
		public string Phone { get; set; }
		public string ShippingAddress { get; set; }
		public string PaymentMethod { get; set; }
		public List<OrderItemResponse> Items { get; set; }
	}
}

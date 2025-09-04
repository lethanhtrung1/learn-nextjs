namespace Rexsport.Application.Dto.Responses {
	public class CartItemResponse {
		public string ProductId { get; set; } = string.Empty;
		public string ProductName { get; set; } = string.Empty;
		public decimal Price { get; set; }
		public int Quantity { get; set; }
	}
}

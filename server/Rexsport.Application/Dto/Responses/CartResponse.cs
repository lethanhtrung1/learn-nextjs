namespace Rexsport.Application.Dto.Responses {
	public class CartResponse {
		public string UserId { get; set; } = string.Empty;
		public decimal TotalPrice { get; set; }
		public List<CartItemResponse> Items { get; set; }
	}
}

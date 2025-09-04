namespace Rexsport.Application.Dto.Requests.Cart {
	public class AddItemToCartRequest {
		public string UserId { get; set; }
		public string ProductId { get; set; }
		public int Quantity { get; set; }
	}
}

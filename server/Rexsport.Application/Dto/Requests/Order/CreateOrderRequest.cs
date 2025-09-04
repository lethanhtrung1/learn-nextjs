using System.Text.Json.Serialization;

namespace Rexsport.Application.Dto.Requests.Order {
	public class CreateOrderRequest {
		public string UserId { get; set; }
		[JsonPropertyName("username")]
		public string Username { get; set; }
		public string Email { get; set; }
		public string ShippingAddress { get; set; }
		public string Phone { get; set; }
	}
}

namespace Rexsport.Application.Dto.Requests.Order {
	public class UpdateOrderStatusRequest {
		public string OrderId { get; set; }
		public string Status { get; set; }
	}
}

namespace Rexsport.Domain.Entities {
	public class Order : BaseEntity {
		public string UserId { get; set; }
		//public string Note { get; set; }
		public DateTime OrderDate { get; set; }
		public decimal TotalAmount { get; set; }
		public string Status { get; set; }
		public string Phone { get; set; }
		public string ShippingAddress { get; set; }
		public virtual User User { get; set; }
		public virtual ICollection<OrderItem> OrderItems { get; set; }
	}
}

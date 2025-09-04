namespace Rexsport.Domain.Entities {
	public class Cart : BaseEntity {
		public string UserId { get; set; }
		public string ProductId { get; set; }
		public int Quantity { get; set; }
		public DateTime CreatedAt { get; set; }
		public DateTime UpdatedAt { get; set; }
		public virtual User User { get; set; }
		public virtual Product Product { get; set; }
	}
}

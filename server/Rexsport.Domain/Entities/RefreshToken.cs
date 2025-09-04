namespace Rexsport.Domain.Entities {
	public class RefreshToken : BaseEntity {
		public string Token { get; set; }
		//public string JwtId { get; set; }
		public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
		public DateTime ExpiresAt { get; set; }
		public DateTime? RevokedAt { get; set; }
		public bool IsActive => RevokedAt == null && DateTime.UtcNow <= ExpiresAt;
		public string UserId { get; set; }
		public User User { get; set; }
		public void Revoke() {
			RevokedAt = DateTime.UtcNow;
		}
	}
}

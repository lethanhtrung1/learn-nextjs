namespace Rexsport.Domain.Entities {
	public class User : BaseEntity {
		public string Username { get; set; } = string.Empty;
		public string Email { get; set; } = string.Empty;
		public string PasswordHash { get; set; } = string.Empty;
		public bool IsActive { get; set; } = true;
		public string RoleId { get; set; }
		public string? Salt { get; set; }
		public ICollection<RefreshToken> RefreshTokens { get; set; } = new List<RefreshToken>();
		public Role Role { get; set; }

		public void RevokeRefreshTokens(string token) {
			var refreshTokens = RefreshTokens.FirstOrDefault(x => x.Token == token);
			if (refreshTokens != null) {
				refreshTokens.Revoke();
			}
		}
	}
}

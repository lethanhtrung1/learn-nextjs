namespace Rexsport.Application.Dto.Responses {
	public class JsonWebTokenResponse {
		public string AccessToken { get; set; }
		//public string RefreshToken { get; set; }
		public DateTimeOffset Expires { get; set; }
		public string Id { get; set; }
		public string Username { get; set; }
		public string Email { get; set; }
		public string Role { get; set; }
	}
}

namespace Rexsport.Application.Dto.Requests.Auth {
	public class RegisterRequest {
		public string Username { get; set; }
		public string Email { get; set; }
		public string Password { get; set; }
		public string ConfirmPassword { get; set; }
		//public string Role { get; set; }
	}
}

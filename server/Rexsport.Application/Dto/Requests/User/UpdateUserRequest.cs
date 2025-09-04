namespace Rexsport.Application.Dto.Requests.User {
	public class UpdateUserRequest {
		public string Username { get; set; }
		public string Email { get; set; }
		public string Role { get; set; } = "User";
	}
}

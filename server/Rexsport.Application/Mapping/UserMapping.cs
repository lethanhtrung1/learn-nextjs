using Rexsport.Application.Dto.Requests.User;
using Rexsport.Application.Dto.Responses;
using Rexsport.Domain.Entities;

namespace Rexsport.Application.Mapping {
	public static class UserMapping {
		public static UserResponse ToDto(this User user) {
			return new UserResponse {
				Id = user.Id,
				Username = user.Username,
				Email = user.Email,
				Role = user.Role?.Name ?? string.Empty,
				IsActive = user.IsActive
			};
		}

		public static User ToEntity(this CreateUserRequest user) {
			return new User {
				Id = Guid.NewGuid().ToString(),
				Username = user.Username,
				Email = user.Email,
				IsActive = true
			};
		}

		public static List<UserResponse> ToDtoList(this IEnumerable<User> users) {
			return users.Select(u => u.ToDto()).ToList();
		}
	}
}

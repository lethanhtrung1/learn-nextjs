using Rexsport.Application.Dto.Requests.Auth;
using Rexsport.Application.Dto.Responses;
using Rexsport.Domain.Entities;

namespace Rexsport.Application.Interfaces {
	public interface IJwtHandler {
		Task<JsonWebTokenResponse> GenerateToken(User user);
		void SetTokensInsideCookie(TokenDto token, string username, string role, DateTimeOffset expires);
	}
}

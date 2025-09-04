using Rexsport.Application.Dto.Requests.Auth;
using Rexsport.Application.Dto.Responses;
using Rexsport.Application.Shared;

namespace Rexsport.Application.Interfaces {
	public interface IAuthService {
		Task<Result<JsonWebTokenResponse>> RegisterAsync(RegisterRequest request);
		Task<Result<JsonWebTokenResponse>> LoginAsync(LoginRequest request);
		Task<Result<JsonWebTokenResponse>> RefreshToken(RefreshTokenRequest request);
		Task<bool> RevokeRefreshToken(string username, string refreshToken);
		Task<(bool, string)> ChangePassword(ChangePasswordRequest request);
		Task<bool> ForgotPassword(ForgotPasswordRequest request);
	}
}

using Rexsport.Application.Dto.Requests.Auth;
using Rexsport.Application.Dto.Responses;
using Rexsport.Application.Interfaces;
using Rexsport.Application.Shared;
using Rexsport.Application.Utilities;
using Rexsport.Domain.Entities;
using Rexsport.Domain.Interfaces;
using System.Security.Cryptography;

namespace Rexsport.Application.Services {
	public class AuthService : IAuthService {
		private readonly IUnitOfWork _unitOfWork;
		private readonly IJwtHandler _jwtHandler;

		public AuthService(IUnitOfWork unitOfWork, IJwtHandler jwtHandler) {
			_unitOfWork = unitOfWork;
			_jwtHandler = jwtHandler;
		}

		public async Task<Result<JsonWebTokenResponse>> LoginAsync(LoginRequest request) {
			var user = await _unitOfWork.Users.GetAsync(x => x.Email == request.Email, includeProperties:"Role");

			if (user is null) {
				return Result<JsonWebTokenResponse>.FailureResult("Invalid email or password");
			}

			// Check password
			if (!SecurityHelper.VerifyPassword(request.Password, user.PasswordHash, Enumerable.Range(0, user.Salt!.Length)
				.Where(x => x % 2 == 0)
				.Select(x => Convert.ToByte(user.Salt.Substring(x, 2), 16)).ToArray())) {
				return Result<JsonWebTokenResponse>.FailureResult("Invalid email or password");
			}

			var refreshToken = new RefreshToken {
				Id = Guid.NewGuid().ToString(),
				Token = GenerateRefreshToken(),
				UserId = user.Id,
				ExpiresAt = DateTime.UtcNow.AddDays(7)
			};

			// Generate JWT
			var jwt = await _jwtHandler.GenerateToken(user);
			//jwt.RefreshToken = refreshToken.Token;

			await _unitOfWork.RefreshTokens.AddAsync(refreshToken);
			await _unitOfWork.SaveChangeAsync();

			// Set tokens inside cookie
			var tokenDto = new TokenDto {
				AccessToken = jwt.AccessToken,
				RefreshToken = refreshToken.Token
			};
			_jwtHandler.SetTokensInsideCookie(tokenDto, user.Username, user.Role.Name, jwt.Expires);

			return Result<JsonWebTokenResponse>.SuccessResult(jwt);
		}

		public async Task<Result<JsonWebTokenResponse>> RegisterAsync(RegisterRequest request) {
			var checkUser = await _unitOfWork.Users.GetAsync(x => x.Email == request.Email, tracked: false);

			if (checkUser is not null) {
				return Result<JsonWebTokenResponse>.FailureResult("Email is already registered");
			}

			var role = await _unitOfWork.Roles.GetAsync(x => x.Name.ToLower() == "user", tracked: false);
			if (role is null) {
				return Result<JsonWebTokenResponse>.FailureResult("Role is incorrect");
			}

			await _unitOfWork.Users.BeginTransactionAsync();
			// new user
			var user = new User {
				Id = Guid.NewGuid().ToString(),
				Username = request.Username,
				Email = request.Email,
				RoleId = role.Id,
				IsActive = true,
				PasswordHash = SecurityHelper.HashPassword(request.Password, out var salt),
			};
			user.Salt = Convert.ToHexString(salt);

			// add user to db
			await _unitOfWork.Users.AddAsync(user);

			// new refresh token
			var refreshToken = new RefreshToken {
				Id = Guid.NewGuid().ToString(),
				Token = GenerateRefreshToken(),
				UserId = user.Id,
				ExpiresAt = DateTime.UtcNow.AddDays(7)
			};

			// Generate access token
			var jwt = await _jwtHandler.GenerateToken(user);
			//jwt.RefreshToken = refreshToken.Token;

			await _unitOfWork.RefreshTokens.AddAsync(refreshToken);
			await _unitOfWork.SaveChangeAsync();
			await _unitOfWork.Users.EndTransactionAsync();

			var tokenDto = new TokenDto {
				AccessToken = jwt.AccessToken,
				RefreshToken = refreshToken.Token
			};
			// set token to cookie
			_jwtHandler.SetTokensInsideCookie(tokenDto, user.Username, role.Name, jwt.Expires);

			return Result<JsonWebTokenResponse>.SuccessResult(jwt);
		}

		private static string GenerateRefreshToken() {
			var randomNumber = new byte[32];
			using var rng = RandomNumberGenerator.Create();
			rng.GetBytes(randomNumber);
			return Convert.ToBase64String(randomNumber);
		}

		public async Task<Result<JsonWebTokenResponse>> RefreshToken(RefreshTokenRequest request) {
			var user = await _unitOfWork.Users.GetAsync(x => x.Username == request.Username, includeProperties: "Role", tracked: false);

			//var decodedRefreshToken = Uri.UnescapeDataString(request.RefreshToken);
			var checkRefreshoken = await _unitOfWork.RefreshTokens
				.GetAsync(x => x.UserId == user.Id &&
					x.Token == request.RefreshToken && x.RevokedAt == null && DateTime.UtcNow <= x.ExpiresAt, tracked: false);

			if (user is null || checkRefreshoken is null) {
				return Result<JsonWebTokenResponse>.FailureResult("Invalid client request");
			}

			var jsonWebToken = await _jwtHandler.GenerateToken(user);

			var tokenDto = new TokenDto {
				AccessToken = jsonWebToken.AccessToken,
				RefreshToken = request.RefreshToken
			};
			_jwtHandler.SetTokensInsideCookie(tokenDto, user.Username, user.Role.Name, jsonWebToken.Expires);

			return Result<JsonWebTokenResponse>.SuccessResult(jsonWebToken);
		}

		public async Task<bool> RevokeRefreshToken(string username, string refreshToken) {
			var user = await _unitOfWork.Users.GetAsync(x => x.Username == username, tracked: false);

			var decodedRefreshToken = Uri.UnescapeDataString(refreshToken);
			var token = await _unitOfWork.RefreshTokens.GetAsync(
				x => x.UserId == user.Id && x.Token == decodedRefreshToken && x.RevokedAt == null && DateTime.UtcNow <= x.ExpiresAt);
			if (token is null) {
				return false;
			}
			token.Revoke();
			await _unitOfWork.RefreshTokens.UpdateAsync(token);
			await _unitOfWork.SaveChangeAsync();

			return true;
		}

		public async Task<(bool, string)> ChangePassword(ChangePasswordRequest request) {
			var user = await _unitOfWork.Users.GetAsync(x => x.Email == request.Email);

			if (user is null) {
				return (false, "Invalid Email");
			}

			if (!SecurityHelper.VerifyPassword(request.CurrentPassword, user.PasswordHash, Enumerable.Range(0, user.Salt!.Length)
					.Where(x => x % 2 == 0)
					.Select(x => Convert.ToByte(user.Salt.Substring(x, 2), 16))
					.ToArray())) {
				return (false, "Invalid current password");
			}

			var newPasswordHash = SecurityHelper.HashPassword(request.NewPassword, out var salt);
			user.PasswordHash = newPasswordHash;
			user.Salt = Convert.ToHexString(salt);

			await _unitOfWork.Users.UpdateAsync(user);
			await _unitOfWork.SaveChangeAsync();

			return (true, "Change password successfull");
		}

		public Task<bool> ForgotPassword(ForgotPasswordRequest request) {
			throw new NotImplementedException();
		}
	}
}

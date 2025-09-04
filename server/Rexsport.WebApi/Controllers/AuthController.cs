using Microsoft.AspNetCore.Mvc;
using Rexsport.Application.Dto.Requests.Auth;
using Rexsport.Application.Interfaces;

namespace Rexsport.WebApi.Controllers {
	[Route("api/auth")]
	[ApiController]
	public class AuthController : ControllerBase {
		private readonly IAuthService _authService;

		public AuthController(IAuthService authService) {
			_authService = authService;
		}

		[HttpPost("login")]
		public async Task<IActionResult> Login([FromBody] LoginRequest request) {
			var result = await _authService.LoginAsync(request);
			if (!result.Success) {
				return Unauthorized(result);
			}
			return Ok(result);
		}

		[HttpPost("register")]
		public async Task<IActionResult> Register([FromBody] RegisterRequest request) {
			var result = await _authService.RegisterAsync(request);
			if (!result.Success) {
				return BadRequest(result);
			}
			return Ok(result);
		}

		[HttpPost("refresh-token")]
		public async Task<IActionResult> RefreshToken() {
			if (!(Request.Cookies.TryGetValue("X-Username", out var userName) && Request.Cookies.TryGetValue("refreshToken", out var refreshToken)))
				return BadRequest();

			var refreshDto = new RefreshTokenRequest {
				Username = userName,
				RefreshToken = refreshToken
			};

			var result = await _authService.RefreshToken(refreshDto);
			if (!result.Success) {
				return BadRequest(result);
			}
			return Ok(result);
		}

		[HttpPost("logout")]
		public async Task<IActionResult> Logout() {
			if (!(Request.Cookies.TryGetValue("X-Username", out var userName) && Request.Cookies.TryGetValue("refreshToken", out var refreshToken)))
				return BadRequest();

			var refreshDto = new RefreshTokenRequest {
				Username = userName,
				RefreshToken = refreshToken
			};

			var result = await _authService.RevokeRefreshToken(userName, refreshToken);
			if (!result) {
				return BadRequest();
			}

			Response.Cookies.Delete("accessToken");
			Response.Cookies.Delete("refreshToken");
			Response.Cookies.Delete("role");
			Response.Cookies.Delete("X-Username");
			Response.Cookies.Delete("expires");
			return Ok();
		}

		[HttpPost("change-password")]
		public async Task<IActionResult> ChangePassword([FromBody] ChangePasswordRequest request) {
			var result = await _authService.ChangePassword(request);
			if (!result.Item1) {
				return BadRequest(result);
			}
			return Ok(result);
		}
	}
}

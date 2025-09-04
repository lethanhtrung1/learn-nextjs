using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using Rexsport.Application.Dto.Requests.Auth;
using Rexsport.Application.Dto.Responses;
using Rexsport.Application.Interfaces;
using Rexsport.Domain.Entities;
using Rexsport.Domain.Interfaces;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace Rexsport.Application.Services {
	public class JwtHandler : IJwtHandler {
		private readonly IConfiguration _configuration;
		private readonly IConfigurationSection _jwtOptions;
		private readonly IUnitOfWork _unitOfWork;
		private readonly IHttpContextAccessor _httpContextAccessor;

		public JwtHandler(IUnitOfWork unitOfWork, IConfiguration configuration, IHttpContextAccessor httpContextAccessor) {
			_unitOfWork = unitOfWork;
			_configuration = configuration;
			_jwtOptions = _configuration.GetSection("Jwt");
			_httpContextAccessor = httpContextAccessor;
		}

		public async Task<JsonWebTokenResponse> GenerateToken(User user) {
			var role = await _unitOfWork.Roles.GetAsync(x => x.Id == user.RoleId);

			var jwtClaims = new List<Claim> {
				new Claim(JwtRegisteredClaimNames.Sub, user.Id),
				new Claim(JwtRegisteredClaimNames.UniqueName, user.Username),
				new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString()),
				new Claim(JwtRegisteredClaimNames.Iat, new DateTimeOffset(DateTime.UtcNow).ToUnixTimeSeconds().ToString(), ClaimValueTypes.Integer64),
				new Claim(ClaimTypes.Role, role.Name)
			};
			var key = Encoding.UTF8.GetBytes(_jwtOptions["Key"]!);

			var jwtTokenHandler = new JwtSecurityTokenHandler();

			var expires = DateTime.UtcNow.Add(TimeSpan.Parse(_jwtOptions["ExpiryTimeFrame"]!));
			var jwtTokenDescriptor = new SecurityTokenDescriptor {
				Issuer = _jwtOptions["Issuer"],
				Audience = _jwtOptions["Audience"],
				Subject = new ClaimsIdentity(jwtClaims),
				Expires = expires,
				NotBefore = DateTime.UtcNow,
				SigningCredentials = new SigningCredentials(new SymmetricSecurityKey(key), SecurityAlgorithms.HmacSha256),
			};

			var token = jwtTokenHandler.CreateToken(jwtTokenDescriptor);

			return new JsonWebTokenResponse {
				AccessToken = jwtTokenHandler.WriteToken(token),
				//RefreshToken = string.Empty,
				Expires = expires,
				Id = user.Id,
				Username = user.Username,
				Email = user.Email,
				Role = role.Name
			};
		}

		public void SetTokensInsideCookie(TokenDto token, string username, string role, DateTimeOffset expires) {
			var context = _httpContextAccessor.HttpContext;

			context.Response.Cookies.Delete("accessToken");
			context.Response.Cookies.Delete("refreshToken");
			context.Response.Cookies.Delete("X-Username");
			context.Response.Cookies.Delete("role");
			context.Response.Cookies.Delete("expires");

			context.Response.Cookies.Append("accessToken", token.AccessToken, new CookieOptions {
				HttpOnly = true,
				Secure = false,
				IsEssential = true,
				SameSite = SameSiteMode.Lax,
				Expires = DateTime.UtcNow.AddMinutes(30)
			});
			context.Response.Cookies.Append("refreshToken", token.RefreshToken, new CookieOptions {
				HttpOnly = true,
				Secure = false,
				IsEssential = true,
				SameSite = SameSiteMode.Lax,
				Expires = DateTime.UtcNow.AddDays(7)
			});
			context.Response.Cookies.Append("X-Username", username, new CookieOptions {
				HttpOnly = false,
				Secure = false,
				IsEssential = true,
				SameSite = SameSiteMode.Lax,
				Expires = DateTime.UtcNow.AddDays(7)
			});
			context.Response.Cookies.Append("role", role, new CookieOptions {
				HttpOnly = false,
				Secure = false,
				IsEssential = true,
				SameSite = SameSiteMode.Lax,
				Expires = DateTime.UtcNow.AddDays(7)
			});
			context.Response.Cookies.Append("expires", expires.ToString("o"), new CookieOptions {
				HttpOnly = false,
				Secure = false,
				IsEssential = true,
				SameSite = SameSiteMode.Lax,
				Expires = DateTime.UtcNow.AddDays(7)
			});
		}
	}
}

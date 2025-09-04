using Microsoft.AspNetCore.Mvc;
using Rexsport.Application.Dto.Requests.User;
using Rexsport.Application.Interfaces;

namespace Rexsport.WebApi.Controllers {
	[Route("api/user")]
	[ApiController]
	public class UserController : ControllerBase {
		private readonly IUserService _userService;

		public UserController(IUserService userService) {
			_userService = userService;
		}

		[HttpGet("{id}")]
		public async Task<IActionResult> GetUserById(string id) {
			var result = await _userService.GetUserByIdAsync(id);
			if (!result.Success) {
				return NotFound(result);
			}
			return Ok(result);
		}

		[HttpGet("all")]
		public async Task<IActionResult> GetAllUsers() {
			var result = await _userService.GetAllUsersAsync();
			if (!result.Success) {
				return BadRequest(result);
			}
			return Ok(result);
		}

		[HttpGet("get-by-username/{username}")]
		public async Task<IActionResult> GetUserByUsername(string username) {
			var result = await _userService.GetUserByUsername(username);
			if (!result.Success) {
				return NotFound(result);
			}
			return Ok(result);
		}

		[HttpGet]
		public async Task<IActionResult> GetUsers([FromQuery] int pageIndex = 1, [FromQuery] int pageSize = 10) {
			var request = new Application.Dto.Requests.PagingRequest { PageNumber = pageIndex, PageSize = pageSize };
			var result = await _userService.GetUsersAsync(request);
			if (!result.Success) {
				return BadRequest(result);
			}
			return Ok(result);
		}

		[HttpPost]
		public async Task<IActionResult> CreateUser([FromBody] CreateUserRequest request) {
			if (request == null) {
				return BadRequest("Request body is null");
			}
			var result = await _userService.CreateUserAsync(request);
			if (!result.Success) {
				return BadRequest(result);
			}
			return CreatedAtAction(nameof(GetUserById), new { id = result.Data?.Id }, result);
		}

		[HttpPut("{id}")]
		public async Task<IActionResult> UpdateUser(string id, [FromBody] UpdateUserRequest request) {
			if (request == null) {
				return BadRequest("Request body is null");
			}
			var result = await _userService.UpdateUserAsync(id, request);
			if (!result.Success) {
				return NotFound(result);
			}
			return Ok(result);
		}

		[HttpDelete("{id}")]
		public async Task<IActionResult> DeleteUser([FromQuery] string id) {
			var success = await _userService.DeleteUserAsync(id);
			if (!success) {
				return NotFound(new { Success = false, Message = "User not found or could not be deleted" });
			}
			return Ok(new { Success = true, Message = "User deleted successfully" });
		}
	}
}

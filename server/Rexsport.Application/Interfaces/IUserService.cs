using Rexsport.Application.Dto.Requests;
using Rexsport.Application.Dto.Requests.User;
using Rexsport.Application.Dto.Responses;
using Rexsport.Application.Shared;

namespace Rexsport.Application.Interfaces {
	public interface IUserService {
		Task<Result<UserResponse>> GetUserByIdAsync(string id);
		Task<Result<List<UserResponse>>> GetAllUsersAsync();
		Task<Result<PagedResult<UserResponse>>> GetUsersAsync(PagingRequest request);
		Task<Result<UserResponse>> CreateUserAsync(CreateUserRequest user);
		Task<Result<UserResponse>> UpdateUserAsync(string id, UpdateUserRequest request);
		Task<bool> DeleteUserAsync(string id);
		Task<Result<UserResponse>> GetUserByUsername(string username);
	}
}

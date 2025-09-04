using Rexsport.Application.Dto.Requests;
using Rexsport.Application.Dto.Requests.User;
using Rexsport.Application.Dto.Responses;
using Rexsport.Application.Interfaces;
using Rexsport.Application.Mapping;
using Rexsport.Application.Shared;
using Rexsport.Application.Utilities;
using Rexsport.Domain.Interfaces;

namespace Rexsport.Application.Services {
	public class UserService : IUserService {
		private readonly IUnitOfWork _unitOfWork;

		public UserService(IUnitOfWork unitOfWork) {
			_unitOfWork = unitOfWork;
		}

		public async Task<Result<UserResponse>> CreateUserAsync(CreateUserRequest user) {
			try {
				var checkUser = await _unitOfWork.Users.GetAsync(x => x.Email == user.Email, tracked: false);
				if (checkUser != null) {
					return Result<UserResponse>.FailureResult("Email already in use");
				}
				var checkRole = await _unitOfWork.Roles.GetAsync(x => x.Name.ToLower() == user.Role.ToLower(), tracked: false);
				if (checkRole == null) {
					return Result<UserResponse>.FailureResult("Role not found");
				}
				var userToDb = user.ToEntity();
				userToDb.RoleId = checkRole.Id;
				userToDb.PasswordHash = SecurityHelper.HashPassword(user.Password, out byte[] salt);
				userToDb.Salt = Convert.ToHexString(salt);

				await _unitOfWork.Users.AddAsync(userToDb);
				await _unitOfWork.SaveChangeAsync();

				var response = userToDb.ToDto();

				return Result<UserResponse>.SuccessResult(response, "Create user success");
			} catch (Exception ex) {
				return Result<UserResponse>.FailureResult($"An error occurred while creating the user: {ex.Message}");
			}
		}

		public async Task<bool> DeleteUserAsync(string id) {
			var checkUser = await _unitOfWork.Users.GetAsync(x => x.Id == id);
			if (checkUser == null) {
				return false;
			}
			checkUser.IsActive = false;
			await _unitOfWork.Users.UpdateAsync(checkUser);
			await _unitOfWork.SaveChangeAsync();

			return true;
		}

		public async Task<Result<List<UserResponse>>> GetAllUsersAsync() {
			var users = await _unitOfWork.Users.GetListAsync(includeProperties: "Role", tracked: false);
			//var response = users.Select(x => new UserResponse {
			//	Id = x.Id,
			//	Username = x.Username,
			//	Email = x.Email,
			//	Role = x.Role.Name,
			//	IsActive = x.IsActive
			//}).ToList();
			var response = users.ToDtoList();
			return Result<List<UserResponse>>.SuccessResult(response, "Retrieve all users success");
		}

		public async Task<Result<UserResponse>> GetUserByIdAsync(string id) {
			var user = await _unitOfWork.Users.GetAsync(x => x.Id == id, includeProperties: "Role", tracked: false);
			if (user == null) {
				return Result<UserResponse>.FailureResult("User not found");
			}
			var response = user.ToDto();
			//response.Role = user.Role.Name;
			return Result<UserResponse>.SuccessResult(response, $"Retrieve user with id: {id} successfull");
		}

		public async Task<Result<UserResponse>> GetUserByUsername(string username) {
			var user = await _unitOfWork.Users.GetAsync(x => x.Username == username, includeProperties: "Role", tracked: false);
			if (user == null) {
				return Result<UserResponse>.FailureResult("User not found");
			}
			var response = user.ToDto();
			return Result<UserResponse>.SuccessResult(response, $"Retrieve user with username: {username} successfull");
		}

		public async Task<Result<PagedResult<UserResponse>>> GetUsersAsync(PagingRequest request) {
			var users = await _unitOfWork.Users
				.GetPagingAsync(x => x.IsActive, includeProperties: "Role", 
				pageNumber: request.PageNumber, pageSize: request.PageSize, tracked: false);

			var response = users.Item1.Select(x => new UserResponse {
				Id = x.Id,
				Username = x.Username,
				Email = x.Email,
				Role = x.Role.Name,
				IsActive = x.IsActive
			}).ToList();

			return Result<PagedResult<UserResponse>>.SuccessResult(
				PagedResult<UserResponse>.Create(response, request.PageNumber, request.PageSize, users.Item2), 
				"Retrieve users success");
		}

		public async Task<Result<UserResponse>> UpdateUserAsync(string id, UpdateUserRequest request) {
			var user = await _unitOfWork.Users.GetAsync(x => x.Id == id, includeProperties: "Role");
			if (user == null) {
				return Result<UserResponse>.FailureResult($"User with id: {id} not found");
			}
			var role = await _unitOfWork.Roles.GetAsync(x => x.Name.ToLower() == request.Role.ToLower(), tracked: false);
			if (role == null) {
				return Result<UserResponse>.FailureResult("Role not found");
			}
			user.Username = request.Username;
			user.Email = request.Email;
			if (user.Role.Name.ToLower() != request.Role.ToLower()) {
				user.RoleId = role.Id;
			}
			await _unitOfWork.Users.UpdateAsync(user);
			await _unitOfWork.SaveChangeAsync();

			var response = user.ToDto();
			return Result<UserResponse>.SuccessResult(response, "Update user success");
		}
	}
}

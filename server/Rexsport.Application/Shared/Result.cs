namespace Rexsport.Application.Shared {
	public class Result<T> {
		public T? Data { get; set; }
		public bool Success { get; set; }
		public string Message { get; set; } = string.Empty;

		public Result() { }

		public Result(T data, bool success, string message) {
			Data = data;
			Success = success;
			Message = message;
		}

		public Result(bool success, string message) {
			Success = success;
			Message = message;
		}

		public static Result<T> SuccessResult(T data, string message = "") {
			return new Result<T>(data, true, message);
		}

		public static Result<T> FailureResult(string message) {
			return new Result<T>(default!, false, message);
		}
	}
}

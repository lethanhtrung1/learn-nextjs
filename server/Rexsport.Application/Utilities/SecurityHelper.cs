using System.Security.Cryptography;
using System.Text;

namespace Rexsport.Application.Utilities {
	public static class SecurityHelper {
		const int keySize = 64;
		const int interations = 350000;
		static readonly HashAlgorithmName hashAlgorithm = HashAlgorithmName.SHA512;

		public static string HashPassword(string password, out byte[] salt) {
			salt = RandomNumberGenerator.GetBytes(keySize);

			var hash = Rfc2898DeriveBytes.Pbkdf2(
				Encoding.UTF8.GetBytes(password),
				salt,
				interations,
				hashAlgorithm,
				keySize
			);
			return Convert.ToHexString(hash);
		}

		public static bool VerifyPassword(string password, string hash, byte[] salt) {
			var hashToCompare = Rfc2898DeriveBytes.Pbkdf2(
				password,
				salt,
				interations,
				hashAlgorithm,
				keySize
			);
			return CryptographicOperations.FixedTimeEquals(hashToCompare, Convert.FromHexString(hash));
		}
	}
}

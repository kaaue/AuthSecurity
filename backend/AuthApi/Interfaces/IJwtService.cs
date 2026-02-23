using AuthApi.Models;

namespace AuthApi.Interfaces;

/// <summary>
/// Contract for JWT token generation.
/// </summary>
public interface IJwtService
{
    /// <summary>
    /// Generates a signed JWT for the given user.
    /// </summary>
    /// <param name="user">The authenticated user.</param>
    /// <returns>A tuple with the signed token string and its UTC expiration time.</returns>
    (string Token, DateTime ExpiresAt) GenerateToken(User user);
}

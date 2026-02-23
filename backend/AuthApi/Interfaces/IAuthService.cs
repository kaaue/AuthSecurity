using AuthApi.DTOs;

namespace AuthApi.Interfaces;

/// <summary>
/// Contract for authentication operations.
/// Abstracted to allow easy mocking in unit tests and future implementation swaps.
/// </summary>
public interface IAuthService
{
    /// <summary>
    /// Registers a new user account.
    /// </summary>
    /// <param name="dto">Registration data provided by the client.</param>
    /// <returns>Auth response containing the JWT token and user info.</returns>
    Task<AuthResponseDto> RegisterAsync(RegisterRequestDto dto);

    /// <summary>
    /// Authenticates an existing user with email and password.
    /// </summary>
    /// <param name="dto">Login credentials provided by the client.</param>
    /// <returns>Auth response containing the JWT token and user info.</returns>
    Task<AuthResponseDto> LoginAsync(LoginRequestDto dto);
}

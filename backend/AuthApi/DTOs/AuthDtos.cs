using System.ComponentModel.DataAnnotations;

namespace AuthApi.DTOs;

// ─────────────────────────────────────────────
//  REQUEST DTOs
// ─────────────────────────────────────────────

/// <summary>
/// Data required to register a new user account.
/// </summary>
public class RegisterRequestDto
{
    /// <summary>Full name of the user (2–100 characters).</summary>
    [Required(ErrorMessage = "Full name is required.")]
    [StringLength(100, MinimumLength = 2, ErrorMessage = "Full name must be between 2 and 100 characters.")]
    public string FullName { get; set; } = string.Empty;

    /// <summary>Valid email address used for authentication.</summary>
    [Required(ErrorMessage = "Email is required.")]
    [EmailAddress(ErrorMessage = "Invalid email format.")]
    [StringLength(150, ErrorMessage = "Email must not exceed 150 characters.")]
    public string Email { get; set; } = string.Empty;

    /// <summary>
    /// Plain-text password (8–50 characters).
    /// Will be hashed with BCrypt before persistence.
    /// </summary>
    [Required(ErrorMessage = "Password is required.")]
    [StringLength(50, MinimumLength = 8, ErrorMessage = "Password must be between 8 and 50 characters.")]
    public string Password { get; set; } = string.Empty;

    /// <summary>Must match the Password field exactly.</summary>
    [Required(ErrorMessage = "Password confirmation is required.")]
    [Compare("Password", ErrorMessage = "Passwords do not match.")]
    public string ConfirmPassword { get; set; } = string.Empty;
}

/// <summary>
/// Credentials required to authenticate an existing user.
/// </summary>
public class LoginRequestDto
{
    /// <summary>Registered email address.</summary>
    [Required(ErrorMessage = "Email is required.")]
    [EmailAddress(ErrorMessage = "Invalid email format.")]
    public string Email { get; set; } = string.Empty;

    /// <summary>Plain-text password to validate against the stored hash.</summary>
    [Required(ErrorMessage = "Password is required.")]
    public string Password { get; set; } = string.Empty;
}

// ─────────────────────────────────────────────
//  RESPONSE DTOs
// ─────────────────────────────────────────────

/// <summary>
/// Standard API response wrapper for consistent response shape.
/// </summary>
public class ApiResponseDto<T>
{
    /// <summary>Whether the request was successful.</summary>
    public bool Success { get; set; }

    /// <summary>Human-readable message describing the result.</summary>
    public string Message { get; set; } = string.Empty;

    /// <summary>Payload returned on success; null on failure.</summary>
    public T? Data { get; set; }

    /// <summary>List of validation or business-rule errors.</summary>
    public List<string> Errors { get; set; } = new();

    public static ApiResponseDto<T> Ok(T data, string message = "Success") =>
        new() { Success = true, Message = message, Data = data };

    public static ApiResponseDto<T> Fail(string message, List<string>? errors = null) =>
        new() { Success = false, Message = message, Errors = errors ?? new() };
}

/// <summary>
/// Payload returned after a successful login or registration.
/// </summary>
public class AuthResponseDto
{
    /// <summary>Signed JWT access token.</summary>
    public string Token { get; set; } = string.Empty;

    /// <summary>UTC expiration time of the token.</summary>
    public DateTime ExpiresAt { get; set; }

    /// <summary>Basic user information for the client.</summary>
    public UserInfoDto User { get; set; } = new();
}

/// <summary>
/// Non-sensitive user information included in the auth response.
/// </summary>
public class UserInfoDto
{
    public int Id { get; set; }
    public string FullName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Role { get; set; } = string.Empty;
}

using AuthApi.DTOs;
using AuthApi.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace AuthApi.Controllers;

/// <summary>
/// Handles user authentication: registration and login.
/// Base route: /api/auth
/// </summary>
[ApiController]
[Route("api/[controller]")]
[Produces("application/json")]
public class AuthController : ControllerBase
{
    private readonly IAuthService _authService;
    private readonly ILogger<AuthController> _logger;

    public AuthController(IAuthService authService, ILogger<AuthController> logger)
    {
        _authService = authService;
        _logger = logger;
    }

    /// <summary>
    /// Registers a new user account.
    /// </summary>
    /// <param name="dto">User registration data.</param>
    /// <returns>JWT token and user info on success.</returns>
    /// <response code="201">Account created successfully.</response>
    /// <response code="400">Validation errors in the request body.</response>
    /// <response code="409">Email address is already registered.</response>
    [HttpPost("register")]
    [ProducesResponseType(typeof(ApiResponseDto<AuthResponseDto>), StatusCodes.Status201Created)]
    [ProducesResponseType(typeof(ApiResponseDto<object>), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ApiResponseDto<object>), StatusCodes.Status409Conflict)]
    public async Task<IActionResult> Register([FromBody] RegisterRequestDto dto)
    {
        if (!ModelState.IsValid)
        {
            var errors = ModelState.Values
                .SelectMany(v => v.Errors)
                .Select(e => e.ErrorMessage)
                .ToList();

            return BadRequest(ApiResponseDto<object>.Fail("Validation failed.", errors));
        }

        var result = await _authService.RegisterAsync(dto);

        return StatusCode(StatusCodes.Status201Created,
            ApiResponseDto<AuthResponseDto>.Ok(result, "Account created successfully."));
    }

    /// <summary>
    /// Authenticates a user and returns a JWT token.
    /// </summary>
    /// <param name="dto">Login credentials.</param>
    /// <returns>JWT token and user info on success.</returns>
    /// <response code="200">Login successful.</response>
    /// <response code="400">Validation errors in the request body.</response>
    /// <response code="401">Invalid email or password.</response>
    [HttpPost("login")]
    [ProducesResponseType(typeof(ApiResponseDto<AuthResponseDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponseDto<object>), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ApiResponseDto<object>), StatusCodes.Status401Unauthorized)]
    public async Task<IActionResult> Login([FromBody] LoginRequestDto dto)
    {
        if (!ModelState.IsValid)
        {
            var errors = ModelState.Values
                .SelectMany(v => v.Errors)
                .Select(e => e.ErrorMessage)
                .ToList();

            return BadRequest(ApiResponseDto<object>.Fail("Validation failed.", errors));
        }

        var result = await _authService.LoginAsync(dto);

        return Ok(ApiResponseDto<AuthResponseDto>.Ok(result, "Login successful."));
    }

    /// <summary>
    /// Returns the profile of the currently authenticated user.
    /// Requires a valid Bearer token.
    /// </summary>
    /// <response code="200">User profile.</response>
    /// <response code="401">Token is missing or invalid.</response>
    [HttpGet("me")]
    [Authorize]
    [ProducesResponseType(typeof(ApiResponseDto<object>), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    public IActionResult Me()
    {
        var profile = new
        {
            Id = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value
              ?? User.FindFirst("sub")?.Value,
            Email = User.FindFirst(System.Security.Claims.ClaimTypes.Email)?.Value
                 ?? User.FindFirst("email")?.Value,
            FullName = User.FindFirst(System.Security.Claims.ClaimTypes.GivenName)?.Value
                    ?? User.FindFirst("given_name")?.Value,
            Role = User.FindFirst(System.Security.Claims.ClaimTypes.Role)?.Value
                ?? User.FindFirst("role")?.Value
        };

        return Ok(ApiResponseDto<object>.Ok(profile, "Authenticated user profile."));
    }
}

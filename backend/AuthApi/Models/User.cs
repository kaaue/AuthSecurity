namespace AuthApi.Models;

/// <summary>
/// Represents a user in the system.
/// Maps to the "users" table in the database.
/// </summary>
public class User
{
    /// <summary>Unique identifier for the user.</summary>
    public int Id { get; set; }

    /// <summary>Full name of the user.</summary>
    public string FullName { get; set; } = string.Empty;

    /// <summary>Unique email address used for login.</summary>
    public string Email { get; set; } = string.Empty;

    /// <summary>BCrypt hashed password. Never store plain-text passwords.</summary>
    public string PasswordHash { get; set; } = string.Empty;

    /// <summary>Role assigned to the user (e.g., "Admin", "User").</summary>
    public string Role { get; set; } = "User";

    /// <summary>Indicates whether the account is active.</summary>
    public bool IsActive { get; set; } = true;

    /// <summary>UTC timestamp when the user was created.</summary>
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    /// <summary>UTC timestamp of the last update to the user record.</summary>
    public DateTime? UpdatedAt { get; set; }
}

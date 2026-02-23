namespace AuthApi.Configuration;

/// <summary>
/// Strongly-typed binding for the "JwtSettings" section in appsettings.json.
/// </summary>
public class JwtSettings
{
    /// <summary>Secret signing key — keep this in a secure vault in production.</summary>
    public string Secret { get; set; } = string.Empty;

    /// <summary>Token issuer (identifies who created the token).</summary>
    public string Issuer { get; set; } = string.Empty;

    /// <summary>Intended audience for the token.</summary>
    public string Audience { get; set; } = string.Empty;

    /// <summary>How long (in minutes) a token remains valid.</summary>
    public int ExpirationInMinutes { get; set; } = 60;
}

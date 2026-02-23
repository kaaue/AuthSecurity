using AuthApi.Models;
using Microsoft.EntityFrameworkCore;

namespace AuthApi.Data;

/// <summary>
/// Entity Framework Core database context.
/// Manages the connection to MySQL and maps domain models to tables.
/// </summary>
public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    /// <summary>Represents the "users" table.</summary>
    public DbSet<User> Users => Set<User>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<User>(entity =>
        {
            entity.ToTable("users");

            entity.HasKey(u => u.Id);

            entity.Property(u => u.Id)
                  .HasColumnName("id")
                  .ValueGeneratedOnAdd();

            entity.Property(u => u.FullName)
                  .HasColumnName("full_name")
                  .HasMaxLength(100)
                  .IsRequired();

            entity.Property(u => u.Email)
                  .HasColumnName("email")
                  .HasMaxLength(150)
                  .IsRequired();

            // Unique index — no two users can share the same email.
            entity.HasIndex(u => u.Email)
                  .IsUnique()
                  .HasDatabaseName("ix_users_email");

            entity.Property(u => u.PasswordHash)
                  .HasColumnName("password_hash")
                  .HasMaxLength(255)
                  .IsRequired();

            entity.Property(u => u.Role)
                  .HasColumnName("role")
                  .HasMaxLength(50)
                  .HasDefaultValue("User");

            entity.Property(u => u.IsActive)
                  .HasColumnName("is_active")
                  .HasDefaultValue(true);

            entity.Property(u => u.CreatedAt)
                  .HasColumnName("created_at")
                  .HasDefaultValueSql("UTC_TIMESTAMP()");

            entity.Property(u => u.UpdatedAt)
                  .HasColumnName("updated_at")
                  .IsRequired(false);
        });
    }
}

using System;
using AuthApi.Data;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Metadata;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;

#nullable disable

namespace AuthApi.Migrations;

[DbContext(typeof(AppDbContext))]
partial class AppDbContextModelSnapshot : ModelSnapshot
{
    protected override void BuildModel(ModelBuilder modelBuilder)
    {
#pragma warning disable 612, 618
        modelBuilder
            .HasAnnotation("ProductVersion", "8.0.0")
            .HasAnnotation("Relational:MaxIdentifierLength", 64)
            .HasAnnotation("MySql:ValueGenerationStrategy", MySqlValueGenerationStrategy.IdentityColumn);

        modelBuilder.Entity("AuthApi.Models.User", b =>
        {
            b.Property<int>("Id")
                .ValueGeneratedOnAdd()
                .HasColumnType("int")
                .HasColumnName("id")
                .HasAnnotation("MySql:ValueGenerationStrategy", MySqlValueGenerationStrategy.IdentityColumn);

            b.Property<DateTime>("CreatedAt")
                .ValueGeneratedOnAdd()
                .HasColumnType("datetime(6)")
                .HasColumnName("created_at")
                .HasDefaultValueSql("UTC_TIMESTAMP()");

            b.Property<string>("Email")
                .IsRequired()
                .HasMaxLength(150)
                .HasColumnType("varchar(150)")
                .HasColumnName("email");

            b.Property<string>("FullName")
                .IsRequired()
                .HasMaxLength(100)
                .HasColumnType("varchar(100)")
                .HasColumnName("full_name");

            b.Property<bool>("IsActive")
                .ValueGeneratedOnAdd()
                .HasColumnType("tinyint(1)")
                .HasColumnName("is_active")
                .HasDefaultValue(true);

            b.Property<string>("PasswordHash")
                .IsRequired()
                .HasMaxLength(255)
                .HasColumnType("varchar(255)")
                .HasColumnName("password_hash");

            b.Property<string>("Role")
                .IsRequired()
                .ValueGeneratedOnAdd()
                .HasMaxLength(50)
                .HasColumnType("varchar(50)")
                .HasColumnName("role")
                .HasDefaultValue("User");

            b.Property<DateTime?>("UpdatedAt")
                .HasColumnType("datetime(6)")
                .HasColumnName("updated_at");

            b.HasKey("Id");

            b.HasIndex("Email")
                .IsUnique()
                .HasDatabaseName("ix_users_email");

            b.ToTable("users", (string)null);
        });
#pragma warning restore 612, 618
    }
}

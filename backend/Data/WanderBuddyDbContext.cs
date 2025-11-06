using Microsoft.EntityFrameworkCore;
using WanderBuddy.Backend.Models;
using System.Text.Json;

namespace WanderBuddy.Backend.Data;

public class WanderBuddyDbContext : DbContext
{
    public WanderBuddyDbContext(DbContextOptions<WanderBuddyDbContext> options) : base(options)
    {
    }

    public DbSet<Agent> Agents { get; set; }
    public DbSet<Customer> Customers { get; set; }
    public DbSet<Trip> Trips { get; set; }
    public DbSet<Itinerary> Itineraries { get; set; }
    public DbSet<Vendor> Vendors { get; set; }
    public DbSet<CustomerPreference> CustomerPreferences { get; set; }
    public DbSet<TripPreference> TripPreferences { get; set; }
    public DbSet<VendorService> VendorServices { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Agent configuration
        modelBuilder.Entity<Agent>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.AgentName).IsRequired().HasMaxLength(100);
            entity.Property(e => e.Email).IsRequired().HasMaxLength(255);
            entity.Property(e => e.PasswordHash).IsRequired();
            entity.Property(e => e.Phone).HasMaxLength(50);
            entity.Property(e => e.CompanyName).HasMaxLength(200);
            entity.Property(e => e.Location).HasMaxLength(100);
            entity.Property(e => e.ProfileImageUrl).HasMaxLength(500);
            
            entity.HasIndex(e => e.Email).IsUnique();
            
            entity.HasMany(e => e.Customers)
                .WithOne(e => e.Agent)
                .HasForeignKey(e => e.AgentId)
                .OnDelete(DeleteBehavior.Restrict);
                
            entity.HasMany(e => e.Trips)
                .WithOne(e => e.Agent)
                .HasForeignKey(e => e.AgentId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        // Customer configuration
        modelBuilder.Entity<Customer>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Name).IsRequired().HasMaxLength(100);
            entity.Property(e => e.Email).IsRequired().HasMaxLength(255);
            entity.Property(e => e.Location).IsRequired().HasMaxLength(100);
            entity.Property(e => e.TotalSpent).HasColumnType("decimal(18,2)");
            entity.Property(e => e.Preferences)
                .HasConversion(
                    v => JsonSerializer.Serialize(v, (JsonSerializerOptions?)null),
                    v => JsonSerializer.Deserialize<List<string>>(v, (JsonSerializerOptions?)null) ?? new List<string>());
            
            entity.HasIndex(e => new { e.Email, e.AgentId }).IsUnique();
        });

        // Trip configuration
        modelBuilder.Entity<Trip>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Title).IsRequired().HasMaxLength(200);
            entity.Property(e => e.Destination).IsRequired().HasMaxLength(100);
            entity.Property(e => e.TotalValue).HasColumnType("decimal(18,2)");
            entity.Property(e => e.AmountPaid).HasColumnType("decimal(18,2)");
            
            entity.HasOne(e => e.Customer)
                .WithMany(e => e.Trips)
                .HasForeignKey(e => e.CustomerId)
                .OnDelete(DeleteBehavior.Cascade);
            
            entity.HasOne(e => e.Vendor)
                .WithMany(e => e.Trips)
                .HasForeignKey(e => e.VendorId)
                .OnDelete(DeleteBehavior.SetNull);
        });

        // Itinerary configuration
        modelBuilder.Entity<Itinerary>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Title).IsRequired().HasMaxLength(200);
            entity.Property(e => e.Location).IsRequired().HasMaxLength(200);
            entity.Property(e => e.Cost).HasColumnType("decimal(18,2)");
            entity.Property(e => e.Latitude).HasColumnType("decimal(10,8)");
            entity.Property(e => e.Longitude).HasColumnType("decimal(11,8)");
            
            entity.HasOne(e => e.Trip)
                .WithMany(e => e.Itineraries)
                .HasForeignKey(e => e.TripId)
                .OnDelete(DeleteBehavior.Cascade);
            
            entity.HasOne(e => e.Vendor)
                .WithMany()
                .HasForeignKey(e => e.VendorId)
                .OnDelete(DeleteBehavior.SetNull);
        });

        // Vendor configuration
        modelBuilder.Entity<Vendor>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Name).IsRequired().HasMaxLength(200);
            entity.Property(e => e.Email).IsRequired().HasMaxLength(255);
            entity.Property(e => e.Location).IsRequired().HasMaxLength(100);
            entity.Property(e => e.CommissionRate).HasColumnType("decimal(5,4)");
            
            entity.HasIndex(e => e.Email).IsUnique();
        });

        // CustomerPreference configuration
        modelBuilder.Entity<CustomerPreference>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.PreferenceType).IsRequired().HasMaxLength(100);
            entity.Property(e => e.PreferenceValue).IsRequired().HasMaxLength(200);
            
            entity.HasOne(e => e.Customer)
                .WithMany(e => e.CustomerPreferences)
                .HasForeignKey(e => e.CustomerId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        // TripPreference configuration
        modelBuilder.Entity<TripPreference>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.PreferenceType).IsRequired().HasMaxLength(100);
            entity.Property(e => e.PreferenceValue).IsRequired().HasMaxLength(200);
            
            entity.HasOne(e => e.Trip)
                .WithMany(e => e.TripPreferences)
                .HasForeignKey(e => e.TripId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        // VendorService configuration
        modelBuilder.Entity<VendorService>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.ServiceName).IsRequired().HasMaxLength(200);
            entity.Property(e => e.BasePrice).HasColumnType("decimal(18,2)");
            
            entity.HasOne(e => e.Vendor)
                .WithMany(e => e.VendorServices)
                .HasForeignKey(e => e.VendorId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        // Seed data
        SeedData(modelBuilder);
    }

    private void SeedData(ModelBuilder modelBuilder)
    {
        // Seed Customers
        modelBuilder.Entity<Customer>().HasData(
            new Customer
            {
                Id = 1,
                Name = "John Smith",
                Email = "john.smith@email.com",
                Phone = "+1-555-0123",
                Location = "New York, NY",
                Preferences = new List<string> { "Luxury", "Adventure", "Cultural" },
                TotalSpent = 15000,
                TripCount = 3,
                Rating = 4.8,
                LastTripDate = DateTime.UtcNow.AddDays(-30),
                JoinedDate = DateTime.UtcNow.AddDays(-365),
                Status = CustomerStatus.VIP
            },
            new Customer
            {
                Id = 2,
                Name = "Sarah Johnson",
                Email = "sarah.johnson@email.com",
                Phone = "+1-555-0124",
                Location = "Los Angeles, CA",
                Preferences = new List<string> { "Beach", "Relaxation", "Spa" },
                TotalSpent = 8500,
                TripCount = 2,
                Rating = 4.5,
                LastTripDate = DateTime.UtcNow.AddDays(-60),
                JoinedDate = DateTime.UtcNow.AddDays(-200),
                Status = CustomerStatus.Active
            }
        );

        // Seed Vendors
        modelBuilder.Entity<Vendor>().HasData(
            new Vendor
            {
                Id = 1,
                Name = "Grand Hotel Resort",
                Email = "reservations@grandhotel.com",
                Phone = "+1-555-5000",
                Location = "Miami, FL",
                Type = VendorType.Hotel,
                Rating = 4.7,
                CommissionRate = 0.15m,
                IsActive = true,
                JoinedDate = DateTime.UtcNow.AddDays(-500),
                Description = "Luxury beachfront resort with world-class amenities"
            },
            new Vendor
            {
                Id = 2,
                Name = "Adventure Tours Inc",
                Email = "info@adventuretours.com",
                Phone = "+1-555-6000",
                Location = "Denver, CO",
                Type = VendorType.Activity,
                Rating = 4.9,
                CommissionRate = 0.20m,
                IsActive = true,
                JoinedDate = DateTime.UtcNow.AddDays(-300),
                Description = "Premium adventure and outdoor activity experiences"
            }
        );
    }
}
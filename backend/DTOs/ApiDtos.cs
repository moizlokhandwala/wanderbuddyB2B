using System.ComponentModel.DataAnnotations;
using WanderBuddy.Backend.Models;

namespace WanderBuddy.Backend.DTOs;

public class CustomerCreateDto
{
    [Required]
    [StringLength(100)]
    public string Name { get; set; } = string.Empty;
    
    [Required]
    [EmailAddress]
    public string Email { get; set; } = string.Empty;
    
    [Phone]
    public string? Phone { get; set; }
    
    [Required]
    public string Location { get; set; } = string.Empty;
    
    public List<string> Preferences { get; set; } = new();
    
    public string? Notes { get; set; }
}

public class CustomerUpdateDto
{
    [Required]
    [StringLength(100)]
    public string Name { get; set; } = string.Empty;
    
    [Required]
    [EmailAddress]
    public string Email { get; set; } = string.Empty;
    
    [Phone]
    public string? Phone { get; set; }
    
    [Required]
    public string Location { get; set; } = string.Empty;
    
    public List<string> Preferences { get; set; } = new();
    
    public string? Notes { get; set; }
    
    public CustomerStatus Status { get; set; }
}

public class CustomerResponseDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string? Phone { get; set; }
    public string Location { get; set; } = string.Empty;
    public List<string> Preferences { get; set; } = new();
    public decimal TotalSpent { get; set; }
    public int TripCount { get; set; }
    public double? Rating { get; set; }
    public DateTime? LastTripDate { get; set; }
    public DateTime JoinedDate { get; set; }
    public string? Notes { get; set; }
    public CustomerStatus Status { get; set; }
    public List<TripSummaryDto> RecentTrips { get; set; } = new();
}

public class TripCreateDto
{
    [Required]
    public string Title { get; set; } = string.Empty;
    
    public string? Description { get; set; }
    
    [Required]
    public string Destination { get; set; } = string.Empty;
    
    [Required]
    public DateTime StartDate { get; set; }
    
    [Required]
    public DateTime EndDate { get; set; }
    
    [Range(0, double.MaxValue)]
    public decimal TotalValue { get; set; }
    
    [Required]
    public int CustomerId { get; set; }
    
    public int? VendorId { get; set; }
}

public class TripSummaryDto
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Destination { get; set; } = string.Empty;
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    public decimal TotalValue { get; set; }
    public TripStatus Status { get; set; }
}

public class VendorCreateDto
{
    [Required]
    public string Name { get; set; } = string.Empty;
    
    [Required]
    [EmailAddress]
    public string Email { get; set; } = string.Empty;
    
    [Phone]
    public string? Phone { get; set; }
    
    [Required]
    public string Location { get; set; } = string.Empty;
    
    [Required]
    public VendorType Type { get; set; }
    
    [Range(0, 5)]
    public double Rating { get; set; }
    
    [Range(0, 1)]
    public decimal CommissionRate { get; set; }
    
    public string? Description { get; set; }
    public string? Website { get; set; }
}
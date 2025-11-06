using System.ComponentModel.DataAnnotations;

namespace WanderBuddy.Backend.Models;

public class Itinerary
{
    public int Id { get; set; }
    
    [Required]
    [StringLength(200)]
    public string Title { get; set; } = string.Empty;
    
    public string? Description { get; set; }
    
    [Required]
    public DateTime Date { get; set; }
    
    [Required]
    public TimeSpan StartTime { get; set; }
    
    public TimeSpan? EndTime { get; set; }
    
    [Required]
    [StringLength(200)]
    public string Location { get; set; } = string.Empty;
    
    public decimal? Latitude { get; set; }
    public decimal? Longitude { get; set; }
    
    [Range(0, double.MaxValue)]
    public decimal Cost { get; set; }
    
    [Required]
    public ItineraryType Type { get; set; }
    
    public int DayNumber { get; set; }
    public int OrderInDay { get; set; }
    
    public bool IsConfirmed { get; set; } = false;
    
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? UpdatedAt { get; set; }
    
    // Foreign Keys
    public int TripId { get; set; }
    public int? VendorId { get; set; }
    
    // Navigation properties
    public virtual Trip Trip { get; set; } = null!;
    public virtual Vendor? Vendor { get; set; }
}

public enum ItineraryType
{
    Flight = 1,
    Hotel = 2,
    Activity = 3,
    Restaurant = 4,
    Transportation = 5,
    Other = 6
}
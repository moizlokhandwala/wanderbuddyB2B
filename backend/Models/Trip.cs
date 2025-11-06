using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace WanderBuddy.Backend.Models;

public class Trip
{
    public int Id { get; set; }
    
    [Required]
    [StringLength(200)]
    public string Title { get; set; } = string.Empty;
    
    public string? Description { get; set; }
    
    [Required]
    [StringLength(100)]
    public string Destination { get; set; } = string.Empty;
    
    [Required]
    public DateTime StartDate { get; set; }
    
    [Required]
    public DateTime EndDate { get; set; }
    
    [Range(0, double.MaxValue)]
    public decimal TotalValue { get; set; }
    
    [Range(0, double.MaxValue)]
    public decimal AmountPaid { get; set; }
    
    public TripStatus Status { get; set; } = TripStatus.Planning;
    
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? UpdatedAt { get; set; }
    
    // Foreign Keys
    [Required]
    public int AgentId { get; set; }
    public int CustomerId { get; set; }
    public int? VendorId { get; set; }
    
    // Navigation properties
    [ForeignKey("AgentId")]
    public virtual Agent Agent { get; set; } = null!;
    public virtual Customer Customer { get; set; } = null!;
    public virtual Vendor? Vendor { get; set; }
    public virtual ICollection<Itinerary> Itineraries { get; set; } = new List<Itinerary>();
    public virtual ICollection<TripPreference> TripPreferences { get; set; } = new List<TripPreference>();
}

public enum TripStatus
{
    Planning = 1,
    Confirmed = 2,
    InProgress = 3,
    Completed = 4,
    Cancelled = 5
}
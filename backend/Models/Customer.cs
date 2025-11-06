using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace WanderBuddy.Backend.Models;

public class Customer
{
    public int Id { get; set; }
    
    [Required]
    [StringLength(100)]
    public string Name { get; set; } = string.Empty;
    
    [Required]
    [EmailAddress]
    [StringLength(255)]
    public string Email { get; set; } = string.Empty;
    
    [Phone]
    [StringLength(20)]
    public string? Phone { get; set; }
    
    [Required]
    [StringLength(100)]
    public string Location { get; set; } = string.Empty;
    
    public List<string> Preferences { get; set; } = new();
    
    [Range(0, double.MaxValue)]
    public decimal TotalSpent { get; set; }
    
    public int TripCount { get; set; }
    
    [Range(0, 5)]
    public double? Rating { get; set; }
    
    public DateTime? LastTripDate { get; set; }
    
    public DateTime JoinedDate { get; set; } = DateTime.UtcNow;
    
    public string? Notes { get; set; }

    // Foreign key for Agent
    [Required]
    public int AgentId { get; set; }

    // Navigation property
    [ForeignKey("AgentId")]
    public virtual Agent Agent { get; set; } = null!;
    
    public CustomerStatus Status { get; set; } = CustomerStatus.Active;
    
    // Navigation properties
    public virtual ICollection<Trip> Trips { get; set; } = new List<Trip>();
    public virtual ICollection<CustomerPreference> CustomerPreferences { get; set; } = new List<CustomerPreference>();
}

public enum CustomerStatus
{
    Active = 1,
    Inactive = 2,
    VIP = 3,
    Suspended = 4
}
using System.ComponentModel.DataAnnotations;

namespace WanderBuddy.Backend.Models;

public class Vendor
{
    public int Id { get; set; }
    
    [Required]
    [StringLength(200)]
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
    
    [Required]
    public VendorType Type { get; set; }
    
    [Range(0, 5)]
    public double Rating { get; set; }
    
    [Range(0, double.MaxValue)]
    public decimal CommissionRate { get; set; }
    
    public bool IsActive { get; set; } = true;
    
    public DateTime JoinedDate { get; set; } = DateTime.UtcNow;
    
    public string? Description { get; set; }
    public string? Website { get; set; }
    
    // Navigation properties
    public virtual ICollection<Trip> Trips { get; set; } = new List<Trip>();
    public virtual ICollection<VendorService> VendorServices { get; set; } = new List<VendorService>();
}

public enum VendorType
{
    Hotel = 1,
    Restaurant = 2,
    Activity = 3,
    Transportation = 4,
    Guide = 5,
    Other = 6
}
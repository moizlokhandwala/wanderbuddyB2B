using System.ComponentModel.DataAnnotations;

namespace WanderBuddy.Backend.Models;

public class VendorService
{
    public int Id { get; set; }
    
    [Required]
    [StringLength(200)]
    public string ServiceName { get; set; } = string.Empty;
    
    public string? Description { get; set; }
    
    [Range(0, double.MaxValue)]
    public decimal BasePrice { get; set; }
    
    [Required]
    public ServiceCategory Category { get; set; }
    
    public bool IsAvailable { get; set; } = true;
    
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? UpdatedAt { get; set; }
    
    // Foreign Key
    public int VendorId { get; set; }
    
    // Navigation property
    public virtual Vendor Vendor { get; set; } = null!;
}

public enum ServiceCategory
{
    Accommodation = 1,
    Dining = 2,
    Activity = 3,
    Transportation = 4,
    Guide = 5,
    Other = 6
}
using System.ComponentModel.DataAnnotations;

namespace WanderBuddy.Backend.Models;

public class CustomerPreference
{
    public int Id { get; set; }
    
    [Required]
    [StringLength(100)]
    public string PreferenceType { get; set; } = string.Empty;
    
    [Required]
    [StringLength(200)]
    public string PreferenceValue { get; set; } = string.Empty;
    
    public bool IsActive { get; set; } = true;
    
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    
    // Foreign Key
    public int CustomerId { get; set; }
    
    // Navigation property
    public virtual Customer Customer { get; set; } = null!;
}
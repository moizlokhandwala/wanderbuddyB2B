using System.ComponentModel.DataAnnotations;

namespace WanderBuddy.Backend.Models;

public class TripPreference
{
    public int Id { get; set; }
    
    [Required]
    [StringLength(100)]
    public string PreferenceType { get; set; } = string.Empty;
    
    [Required]
    [StringLength(200)]
    public string PreferenceValue { get; set; } = string.Empty;
    
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    
    // Foreign Key
    public int TripId { get; set; }
    
    // Navigation property
    public virtual Trip Trip { get; set; } = null!;
}
using System.ComponentModel.DataAnnotations;

namespace OnlineStore.API.Models;

public class Review
{
    [Key]
    public int Id { get; set; }

    public int ProductId { get; set; }

    public int UserId { get; set; }

    [Required]
    [Range(1, 5)]
    public int Rating { get; set; }

    [Required]
    [MaxLength(255)]
    public string Title { get; set; } = string.Empty;

    [Required]
    public string Comment { get; set; } = string.Empty;

    public bool IsVerifiedPurchase { get; set; } = false;

    public bool IsApproved { get; set; } = true;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public DateTime? UpdatedAt { get; set; }

    // Navigation properties
    public virtual Product Product { get; set; } = null!;
    public virtual User User { get; set; } = null!;
}

using System.ComponentModel.DataAnnotations.Schema;

namespace RvdShop.Api.Models;

public class Order
{
    public int Id { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    
    [Column(TypeName = "decimal(18,2)")]
    public decimal TotalAmount { get; set; }
    
    public string Address { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    
    // Связь с пользователем
    public int UserId { get; set; }
    public User? User { get; set; }

    // Список товаров в заказе
    public List<OrderItem> Items { get; set; } = new();
}
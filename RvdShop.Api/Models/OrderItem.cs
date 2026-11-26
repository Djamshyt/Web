using System.ComponentModel.DataAnnotations.Schema;

namespace RvdShop.Api.Models;

public class OrderItem
{
    public int Id { get; set; }
    public int Quantity { get; set; }
    
    [Column(TypeName = "decimal(18,2)")]
    public decimal Price { get; set; } // Цена на момент покупки
    
    public int ProductId { get; set; }
    public Product? Product { get; set; }
    
    public int OrderId { get; set; }
    public Order? Order { get; set; }
}
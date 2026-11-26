using Microsoft.EntityFrameworkCore;
using RvdShop.Api.Models;

namespace RvdShop.Api.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Category> Categories { get; set; }
    
    // ВОТ ЭТОЙ СТРОКИ НЕ ХВАТАЛО:
    public DbSet<Product> Products { get; set; } 

    public DbSet<User> Users { get; set; }
    public DbSet<Order> Orders { get; set; }
    public DbSet<OrderItem> OrderItems { get; set; }
}

using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore; // <-- Обязательно для метода Include
using RvdShop.Api.Data;
using RvdShop.Api.Models;
using System.Security.Claims;

namespace RvdShop.Api.Controllers;

[Authorize] // Доступ только для авторизованных пользователей
[ApiController]
[Route("api/[controller]")]
public class OrdersController : ControllerBase
{
    private readonly AppDbContext _context;

    public OrdersController(AppDbContext context)
    {
        _context = context;
    }

    // --- DTO для создания заказа ---
    public record OrderItemDto(int ProductId, int Quantity, decimal Price);
    public record CreateOrderDto(string Address, string Phone, List<OrderItemDto> Items);

    // --- DTO для чтения заказов ---
    public record MyOrderItemDto(string ProductName, int Quantity, decimal Price);
    public record MyOrderDto(int Id, DateTime CreatedAt, decimal TotalAmount, string Address, List<MyOrderItemDto> Items);

    // POST: api/orders (Создание заказа)
    [HttpPost]
    public async Task<IActionResult> CreateOrder(CreateOrderDto dto)
    {
        // Достаем ID пользователя из JWT-токена
        var userIdString = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        if (userIdString == null) return Unauthorized();
        int userId = int.Parse(userIdString);

        // Формируем сущность заказа
        var order = new Order
        {
            UserId = userId,
            Address = dto.Address,
            Phone = dto.Phone,
            TotalAmount = dto.Items.Sum(i => i.Price * i.Quantity),
            Items = dto.Items.Select(i => new OrderItem
            {
                ProductId = i.ProductId,
                Quantity = i.Quantity,
                Price = i.Price
            }).ToList()
        };

        _context.Orders.Add(order);
        await _context.SaveChangesAsync();

        return Ok(new { message = "Заказ успешно оформлен!", orderId = order.Id });
    }

    // GET: api/orders/my (Получение истории заказов текущего пользователя)
    [HttpGet("my")]
    public async Task<IActionResult> GetMyOrders()
    {
        var userIdString = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        if (userIdString == null) return Unauthorized();
        int userId = int.Parse(userIdString);

        // Достаем заказы, сортируем по дате
        var orders = await _context.Orders
            .Where(o => o.UserId == userId)
            .Include(o => o.Items)
            .ThenInclude(i => i.Product)
            .OrderByDescending(o => o.CreatedAt)
            .Select(o => new MyOrderDto(
                o.Id,
                o.CreatedAt,
                o.TotalAmount,
                o.Address,
                o.Items.Select(i => new MyOrderItemDto(
                    i.Product != null ? i.Product.Name : "Товар удален",
                    i.Quantity,
                    i.Price
                )).ToList()
            ))
            .ToListAsync();

        return Ok(orders);
    }
}
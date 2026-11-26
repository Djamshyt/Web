using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using RvdShop.Api.Data;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.AspNetCore.Authorization; 

// ВОТ ЭТА СТРОКА РЕШАЕТ ПРОБЛЕМУ ДУБЛИКАТОВ:
using User = RvdShop.Api.Models.User; 

namespace RvdShop.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly AppDbContext _context;

    public AuthController(AppDbContext context)
    {
        _context = context;
    }

    // DTO для приема данных от React
    public record UserDto(string Email, string Password);

    [HttpPost("register")]
    public async Task<IActionResult> Register(UserDto request)
    {
        // Проверяем, есть ли уже такой пользователь
        if (await _context.Users.AnyAsync(u => u.Email == request.Email))
            return BadRequest("Пользователь с таким email уже существует.");

        // Создаем пользователя
        var user = new User
        {
            Email = request.Email,
            // Хешируем пароль перед сохранением в БД!
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.Password)
        };

        _context.Users.Add(user);
        await _context.SaveChangesAsync();

        return Ok(new { message = "Регистрация успешна!" });
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login(UserDto request)
    {
        var user = await _context.Users.FirstOrDefaultAsync(u => u.Email == request.Email);
        
        // Проверяем, найден ли пользователь и совпадает ли пароль с хешем
        if (user == null || !BCrypt.Net.BCrypt.Verify(request.Password, user.PasswordHash))
            return Unauthorized("Неверный email или пароль.");

        // Генерируем токен
        var token = CreateToken(user);
        return Ok(new { token });
    }

    [Authorize] // Защита: без токена не пустит
    [HttpGet("me")]
    public async Task<IActionResult> GetMe()
    {
        // Достаем ID пользователя из токена
        var userIdString = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        if (userIdString == null) return Unauthorized();

        // Ищем пользователя в базе
        var user = await _context.Users.FindAsync(int.Parse(userIdString));
        if (user == null) return NotFound();

        // Возвращаем данные
        return Ok(new { user.Id, user.Email, user.Role });
    }

    private string CreateToken(User user)
    {
        var secretKey = "SUPER_SECRET_KEY_FOR_RVD_SHOP_1234567890!";
        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(secretKey));
        var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

        var claims = new[]
        {
            new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
            new Claim(ClaimTypes.Email, user.Email),
            new Claim(ClaimTypes.Role, user.Role)
        };

        var token = new JwtSecurityToken(
            claims: claims,
            expires: DateTime.UtcNow.AddDays(1), // Токен живет 1 день
            signingCredentials: creds
        );

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}
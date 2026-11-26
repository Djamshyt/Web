namespace RvdShop.Api.Models;

public class User
{
    public int Id { get; set; }
    public string Email { get; set; } = string.Empty;
    public string PasswordHash { get; set; } = string.Empty; // Пароль в открытом виде хранить НЕЛЬЗЯ
    public string Role { get; set; } = "User"; // Роль (User или Admin)
}
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;
using RvdShop.Api.Data;

namespace RvdShop.Api;

public class DesignTimeDbContextFactory : IDesignTimeDbContextFactory<AppDbContext>
{
    public AppDbContext CreateDbContext(string[] args)
    {
        var optionsBuilder = new DbContextOptionsBuilder<AppDbContext>();
        
        // Используем правильный экземпляр и базу RvdShopDb
        optionsBuilder.UseSqlServer("Server=localhost\\MSSQLSERVER01;Database=RvdShopDb;Trusted_Connection=True;TrustServerCertificate=True;");

        return new AppDbContext(optionsBuilder.Options);
    }
}
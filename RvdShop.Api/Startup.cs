using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using RvdShop.Api.Data;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Text;


namespace RvdShop.Api
{
    public class Startup
    {
        public IConfiguration Configuration { get; }

        public Startup(IConfiguration configuration)
        {
            Configuration = configuration;
        }

        public void ConfigureServices(IServiceCollection services)
        {
            // 1. Подключение к базе данных MS SQL
            services.AddDbContext<AppDbContext>(options =>
                options.UseSqlServer(Configuration.GetConnectionString("DefaultConnection")));

            // 2. Настройка CORS для React
            services.AddCors(options =>
            {
                options.AddPolicy("AllowFrontend",
                    policy =>
                    {
                        policy.WithOrigins("http://localhost:5173") // Разрешаем запросы с фронтенда
                            .AllowAnyHeader()
                            .AllowAnyMethod();
                    });
            });

            // 3. Настройка JWT Аутентификации (Токены)
            var secretKey = "SUPER_SECRET_KEY_FOR_RVD_SHOP_1234567890!"; // Ключ должен совпадать с AuthController!
            services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
                .AddJwtBearer(options =>
                {
                    options.TokenValidationParameters = new TokenValidationParameters
                    {
                        ValidateIssuerSigningKey = true,
                        IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(secretKey)),
                        ValidateIssuer = false,
                        ValidateAudience = false
                    };
                });

            services.AddControllers();
            services.AddEndpointsApiExplorer();
            services.AddSwaggerGen();
        }

        public void Configure(IApplicationBuilder app, IWebHostEnvironment env)
        {
            if (env.IsDevelopment())
            {
                app.UseSwagger();
                app.UseSwaggerUI();
            }

            // ВАЖЕН ПОРЯДОК:
            app.UseRouting(); 
            app.UseCors("AllowFrontend"); // CORS после Routing
            
            app.UseAuthentication(); // Кто ты? (Проверка токена)
            app.UseAuthorization();  // Что тебе можно? (Проверка прав)

            // Автоматический засев базы данных при запуске
            using (var scope = app.ApplicationServices.CreateScope())
            {
                var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
                db.Database.Migrate(); // Применяем миграции

                // Засев Категорий
                if (!db.Categories.Any())
                {
                    db.Categories.AddRange(
                        new Models.Category { Name = "Рукава высокого давления (РВД)", Description = "Рукава для гидравлических систем", ImageUrl = "/images/categories/hoses.jpg" },
                        new Models.Category { Name = "Фитинги", Description = "Соединительные элементы: BSP, JIC, ORFS", ImageUrl = "/images/categories/fittings.jpg" },
                        new Models.Category { Name = "Быстроразъемные соединения (БРС)", Description = "Для быстрого подключения", ImageUrl = "/images/categories/couplings.jpg" },
                        new Models.Category { Name = "Переходники и адаптеры", Description = "Переходы между стандартами резьб", ImageUrl = "/images/categories/adapters.jpg" },
                        new Models.Category { Name = "Хомуты и крепёж", Description = "Для фиксации рукавов", ImageUrl = "/images/categories/clamps.jpg" },
                        new Models.Category { Name = "Аксессуары", Description = "Заглушки, защитные чехлы, инструмент", ImageUrl = "/images/categories/accessories.jpg" }
                    );
                    db.SaveChanges();
                }

                // Засев Товаров
                if (!db.Products.Any())
                {
                    var hoses = db.Categories.FirstOrDefault(c => c.Name.Contains("РВД"));
                    var fittings = db.Categories.FirstOrDefault(c => c.Name.Contains("Фитинги"));

                    if (hoses != null && fittings != null)
                    {
                        db.Products.AddRange(
                            new Models.Product { Name = "Рукав РВД 1SN DN12", SKU = "HOSE-1SN-12", Price = 1250m, Description = "Рабочее давление 225 бар. Оплетка из стальной проволоки.", CategoryId = hoses.Id, ImageUrl = "/images/products/hose-1sn.jpg" },
                            new Models.Product { Name = "Рукав РВД 2SN DN16", SKU = "HOSE-2SN-16", Price = 2100m, Description = "Двухоплеточный рукав. Давление до 400 бар.", CategoryId = hoses.Id, ImageUrl = "/images/products/hose-2sn.jpg" },
                            new Models.Product { Name = "Фитинг BSP 1/2\"", SKU = "FIT-BSP-12", Price = 450m, Description = "Стальной фитинг с наружной резьбой BSP.", CategoryId = fittings.Id, ImageUrl = "/images/products/fitting-bsp.jpg" },
                            new Models.Product { Name = "Фитинг JIC 3/4\"", SKU = "FIT-JIC-34", Price = 620m, Description = "Фитинг под конус 74 градуса (JIC).", CategoryId = fittings.Id, ImageUrl = "/images/products/fitting-jic.jpg" },
                            new Models.Product { Name = "Фитинг ORFS 1\"", SKU = "FIT-ORFS-1", Price = 890m, Description = "Фитинг с плоским уплотнением ORFS.", CategoryId = fittings.Id, ImageUrl = "/images/products/fitting-orfs.jpg" }
                        );
                        db.SaveChanges();
                    }
                }
            }

            app.UseEndpoints(endpoints =>
            {
                endpoints.MapControllers();
            });
        }
    }
}
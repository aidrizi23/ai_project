using Microsoft.EntityFrameworkCore;
using OnlineStore.API.Models;

namespace OnlineStore.API.Data;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }

    public DbSet<User> Users { get; set; }
    public DbSet<Product> Products { get; set; }
    public DbSet<ProductImage> ProductImages { get; set; }
    public DbSet<Category> Categories { get; set; }
    public DbSet<Cart> Carts { get; set; }
    public DbSet<CartItem> CartItems { get; set; }
    public DbSet<Order> Orders { get; set; }
    public DbSet<OrderItem> OrderItems { get; set; }
    public DbSet<Address> Addresses { get; set; }
    public DbSet<Review> Reviews { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // User configuration
        modelBuilder.Entity<User>(entity =>
        {
            entity.HasIndex(e => e.Email).IsUnique();
            entity.HasOne(u => u.Cart)
                .WithOne(c => c.User)
                .HasForeignKey<Cart>(c => c.UserId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        // Product configuration
        modelBuilder.Entity<Product>(entity =>
        {
            entity.HasIndex(e => e.SKU).IsUnique();
            entity.HasOne(p => p.Category)
                .WithMany(c => c.Products)
                .HasForeignKey(p => p.CategoryId)
                .OnDelete(DeleteBehavior.SetNull);
        });

        // Category configuration
        modelBuilder.Entity<Category>(entity =>
        {
            entity.HasIndex(e => e.Slug).IsUnique();
        });

        // Order configuration
        modelBuilder.Entity<Order>(entity =>
        {
            entity.HasIndex(e => e.OrderNumber).IsUnique();
            entity.HasOne(o => o.User)
                .WithMany(u => u.Orders)
                .HasForeignKey(o => o.UserId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        // Review configuration
        modelBuilder.Entity<Review>(entity =>
        {
            entity.HasOne(r => r.Product)
                .WithMany(p => p.Reviews)
                .HasForeignKey(r => r.ProductId)
                .OnDelete(DeleteBehavior.Cascade);

            entity.HasOne(r => r.User)
                .WithMany(u => u.Reviews)
                .HasForeignKey(r => r.UserId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        // Seed initial data
        SeedData(modelBuilder);
    }

    private void SeedData(ModelBuilder modelBuilder)
    {
        // Seed admin user (password: Admin@123)
        modelBuilder.Entity<User>().HasData(
            new User
            {
                Id = 1,
                Email = "admin@store.com",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("Admin@123"),
                FirstName = "Admin",
                LastName = "User",
                Role = UserRole.Admin,
                IsActive = true,
                CreatedAt = DateTime.UtcNow
            }
        );

        // Seed categories
        modelBuilder.Entity<Category>().HasData(
            new Category { Id = 1, Name = "Electronics", Slug = "electronics", Description = "Electronic devices and accessories", IsActive = true, DisplayOrder = 1, CreatedAt = DateTime.UtcNow },
            new Category { Id = 2, Name = "Clothing", Slug = "clothing", Description = "Fashion and apparel", IsActive = true, DisplayOrder = 2, CreatedAt = DateTime.UtcNow },
            new Category { Id = 3, Name = "Books", Slug = "books", Description = "Books and reading materials", IsActive = true, DisplayOrder = 3, CreatedAt = DateTime.UtcNow },
            new Category { Id = 4, Name = "Home & Garden", Slug = "home-garden", Description = "Home improvement and garden supplies", IsActive = true, DisplayOrder = 4, CreatedAt = DateTime.UtcNow },
            new Category { Id = 5, Name = "Sports", Slug = "sports", Description = "Sports equipment and outdoor gear", IsActive = true, DisplayOrder = 5, CreatedAt = DateTime.UtcNow }
        );

        // Seed sample products
        modelBuilder.Entity<Product>().HasData(
            new Product
            {
                Id = 1,
                Name = "Wireless Headphones",
                ShortDescription = "High-quality wireless headphones with noise cancellation",
                Description = "Experience premium sound quality with these professional wireless headphones. Features include active noise cancellation, 30-hour battery life, and comfortable over-ear design.",
                Price = 199.99m,
                CompareAtPrice = 249.99m,
                SKU = "WH-001",
                StockQuantity = 50,
                IsActive = true,
                IsFeatured = true,
                CategoryId = 1,
                MainImageUrl = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
                CreatedAt = DateTime.UtcNow
            },
            new Product
            {
                Id = 2,
                Name = "Smart Watch",
                ShortDescription = "Feature-rich smartwatch with fitness tracking",
                Description = "Stay connected and track your fitness goals with this advanced smartwatch. Includes heart rate monitoring, GPS, and smartphone notifications.",
                Price = 299.99m,
                SKU = "SW-002",
                StockQuantity = 35,
                IsActive = true,
                IsFeatured = true,
                CategoryId = 1,
                MainImageUrl = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
                CreatedAt = DateTime.UtcNow
            },
            new Product
            {
                Id = 3,
                Name = "Cotton T-Shirt",
                ShortDescription = "Comfortable 100% organic cotton t-shirt",
                Description = "Classic fit t-shirt made from premium organic cotton. Perfect for everyday wear with a variety of colors available.",
                Price = 29.99m,
                SKU = "TS-003",
                StockQuantity = 100,
                IsActive = true,
                CategoryId = 2,
                MainImageUrl = "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
                CreatedAt = DateTime.UtcNow
            },
            new Product
            {
                Id = 4,
                Name = "Programming Guide",
                ShortDescription = "Complete guide to modern web development",
                Description = "Master the art of web development with this comprehensive guide. Covers HTML, CSS, JavaScript, and modern frameworks.",
                Price = 49.99m,
                CompareAtPrice = 69.99m,
                SKU = "BK-004",
                StockQuantity = 75,
                IsActive = true,
                IsFeatured = true,
                CategoryId = 3,
                MainImageUrl = "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500",
                CreatedAt = DateTime.UtcNow
            },
            new Product
            {
                Id = 5,
                Name = "Yoga Mat",
                ShortDescription = "Premium non-slip yoga mat",
                Description = "High-quality yoga mat with excellent grip and cushioning. Perfect for yoga, pilates, and floor exercises.",
                Price = 39.99m,
                SKU = "YM-005",
                StockQuantity = 60,
                IsActive = true,
                CategoryId = 5,
                MainImageUrl = "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500",
                CreatedAt = DateTime.UtcNow
            },
            new Product
            {
                Id = 6,
                Name = "Coffee Maker",
                ShortDescription = "Programmable coffee maker with thermal carafe",
                Description = "Start your day right with this programmable coffee maker. Features include auto-brew, thermal carafe, and pause-and-serve function.",
                Price = 89.99m,
                SKU = "CM-006",
                StockQuantity = 40,
                IsActive = true,
                CategoryId = 4,
                MainImageUrl = "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500",
                CreatedAt = DateTime.UtcNow
            }
        );
    }
}

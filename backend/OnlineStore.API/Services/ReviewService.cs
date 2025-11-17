using Microsoft.EntityFrameworkCore;
using OnlineStore.API.Data;
using OnlineStore.API.DTOs;
using OnlineStore.API.Models;

namespace OnlineStore.API.Services;

public interface IReviewService
{
    Task<List<ReviewResponse>> GetProductReviewsAsync(int productId);
    Task<ReviewResponse> CreateReviewAsync(int userId, CreateReviewRequest request);
    Task<ReviewResponse> UpdateReviewAsync(int userId, int reviewId, UpdateReviewRequest request);
    Task<bool> DeleteReviewAsync(int userId, int reviewId);
}

public class ReviewService : IReviewService
{
    private readonly ApplicationDbContext _context;

    public ReviewService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<List<ReviewResponse>> GetProductReviewsAsync(int productId)
    {
        return await _context.Reviews
            .Include(r => r.User)
            .Where(r => r.ProductId == productId && r.IsApproved)
            .OrderByDescending(r => r.CreatedAt)
            .Select(r => new ReviewResponse
            {
                Id = r.Id,
                ProductId = r.ProductId,
                UserId = r.UserId,
                UserName = $"{r.User.FirstName} {r.User.LastName}",
                Rating = r.Rating,
                Title = r.Title,
                Comment = r.Comment,
                IsVerifiedPurchase = r.IsVerifiedPurchase,
                CreatedAt = r.CreatedAt
            })
            .ToListAsync();
    }

    public async Task<ReviewResponse> CreateReviewAsync(int userId, CreateReviewRequest request)
    {
        // Check if user already reviewed this product
        var existingReview = await _context.Reviews
            .FirstOrDefaultAsync(r => r.ProductId == request.ProductId && r.UserId == userId);

        if (existingReview != null)
        {
            throw new Exception("You have already reviewed this product");
        }

        // Check if product exists
        var product = await _context.Products.FindAsync(request.ProductId);
        if (product == null)
        {
            throw new Exception("Product not found");
        }

        // Check if user purchased this product
        var hasPurchased = await _context.Orders
            .Include(o => o.Items)
            .AnyAsync(o => o.UserId == userId &&
                          o.Items.Any(i => i.ProductId == request.ProductId) &&
                          o.PaymentStatus == PaymentStatus.Paid);

        var review = new Review
        {
            ProductId = request.ProductId,
            UserId = userId,
            Rating = request.Rating,
            Title = request.Title,
            Comment = request.Comment,
            IsVerifiedPurchase = hasPurchased,
            IsApproved = true,
            CreatedAt = DateTime.UtcNow
        };

        _context.Reviews.Add(review);
        await _context.SaveChangesAsync();

        var user = await _context.Users.FindAsync(userId);

        return new ReviewResponse
        {
            Id = review.Id,
            ProductId = review.ProductId,
            UserId = review.UserId,
            UserName = user != null ? $"{user.FirstName} {user.LastName}" : "Anonymous",
            Rating = review.Rating,
            Title = review.Title,
            Comment = review.Comment,
            IsVerifiedPurchase = review.IsVerifiedPurchase,
            CreatedAt = review.CreatedAt
        };
    }

    public async Task<ReviewResponse> UpdateReviewAsync(int userId, int reviewId, UpdateReviewRequest request)
    {
        var review = await _context.Reviews
            .Include(r => r.User)
            .FirstOrDefaultAsync(r => r.Id == reviewId && r.UserId == userId);

        if (review == null)
        {
            throw new Exception("Review not found");
        }

        review.Rating = request.Rating;
        review.Title = request.Title;
        review.Comment = request.Comment;
        review.UpdatedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync();

        return new ReviewResponse
        {
            Id = review.Id,
            ProductId = review.ProductId,
            UserId = review.UserId,
            UserName = $"{review.User.FirstName} {review.User.LastName}",
            Rating = review.Rating,
            Title = review.Title,
            Comment = review.Comment,
            IsVerifiedPurchase = review.IsVerifiedPurchase,
            CreatedAt = review.CreatedAt
        };
    }

    public async Task<bool> DeleteReviewAsync(int userId, int reviewId)
    {
        var review = await _context.Reviews
            .FirstOrDefaultAsync(r => r.Id == reviewId && r.UserId == userId);

        if (review == null)
        {
            throw new Exception("Review not found");
        }

        _context.Reviews.Remove(review);
        await _context.SaveChangesAsync();

        return true;
    }
}

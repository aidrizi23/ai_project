using Microsoft.EntityFrameworkCore;
using OnlineStore.API.Data;
using OnlineStore.API.DTOs;
using OnlineStore.API.Models;

namespace OnlineStore.API.Services;

public interface IAddressService
{
    Task<List<AddressResponse>> GetUserAddressesAsync(int userId);
    Task<AddressResponse> GetAddressByIdAsync(int userId, int addressId);
    Task<AddressResponse> CreateAddressAsync(int userId, CreateAddressRequest request);
    Task<AddressResponse> UpdateAddressAsync(int userId, int addressId, UpdateAddressRequest request);
    Task<bool> DeleteAddressAsync(int userId, int addressId);
    Task<AddressResponse> SetDefaultAddressAsync(int userId, int addressId);
}

public class AddressService : IAddressService
{
    private readonly ApplicationDbContext _context;

    public AddressService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<List<AddressResponse>> GetUserAddressesAsync(int userId)
    {
        return await _context.Addresses
            .Where(a => a.UserId == userId)
            .OrderByDescending(a => a.IsDefault)
            .ThenByDescending(a => a.CreatedAt)
            .Select(a => new AddressResponse
            {
                Id = a.Id,
                FullName = a.FullName,
                AddressLine1 = a.AddressLine1,
                AddressLine2 = a.AddressLine2,
                City = a.City,
                State = a.State,
                ZipCode = a.ZipCode,
                Country = a.Country,
                Phone = a.Phone,
                IsDefault = a.IsDefault
            })
            .ToListAsync();
    }

    public async Task<AddressResponse> GetAddressByIdAsync(int userId, int addressId)
    {
        var address = await _context.Addresses
            .FirstOrDefaultAsync(a => a.Id == addressId && a.UserId == userId);

        if (address == null)
        {
            throw new Exception("Address not found");
        }

        return new AddressResponse
        {
            Id = address.Id,
            FullName = address.FullName,
            AddressLine1 = address.AddressLine1,
            AddressLine2 = address.AddressLine2,
            City = address.City,
            State = address.State,
            ZipCode = address.ZipCode,
            Country = address.Country,
            Phone = address.Phone,
            IsDefault = address.IsDefault
        };
    }

    public async Task<AddressResponse> CreateAddressAsync(int userId, CreateAddressRequest request)
    {
        // If this is the first address or marked as default, set as default
        var hasAddresses = await _context.Addresses.AnyAsync(a => a.UserId == userId);
        var isDefault = !hasAddresses || request.IsDefault;

        // If setting as default, remove default from other addresses
        if (isDefault)
        {
            var existingAddresses = await _context.Addresses
                .Where(a => a.UserId == userId && a.IsDefault)
                .ToListAsync();

            foreach (var addr in existingAddresses)
            {
                addr.IsDefault = false;
            }
        }

        var address = new Address
        {
            UserId = userId,
            FullName = request.FullName,
            AddressLine1 = request.AddressLine1,
            AddressLine2 = request.AddressLine2,
            City = request.City,
            State = request.State,
            ZipCode = request.ZipCode,
            Country = request.Country,
            Phone = request.Phone,
            IsDefault = isDefault,
            CreatedAt = DateTime.UtcNow
        };

        _context.Addresses.Add(address);
        await _context.SaveChangesAsync();

        return await GetAddressByIdAsync(userId, address.Id);
    }

    public async Task<AddressResponse> UpdateAddressAsync(int userId, int addressId, UpdateAddressRequest request)
    {
        var address = await _context.Addresses
            .FirstOrDefaultAsync(a => a.Id == addressId && a.UserId == userId);

        if (address == null)
        {
            throw new Exception("Address not found");
        }

        // If setting as default, remove default from other addresses
        if (request.IsDefault && !address.IsDefault)
        {
            var existingAddresses = await _context.Addresses
                .Where(a => a.UserId == userId && a.IsDefault)
                .ToListAsync();

            foreach (var addr in existingAddresses)
            {
                addr.IsDefault = false;
            }
        }

        address.FullName = request.FullName;
        address.AddressLine1 = request.AddressLine1;
        address.AddressLine2 = request.AddressLine2;
        address.City = request.City;
        address.State = request.State;
        address.ZipCode = request.ZipCode;
        address.Country = request.Country;
        address.Phone = request.Phone;
        address.IsDefault = request.IsDefault;

        await _context.SaveChangesAsync();

        return await GetAddressByIdAsync(userId, addressId);
    }

    public async Task<bool> DeleteAddressAsync(int userId, int addressId)
    {
        var address = await _context.Addresses
            .FirstOrDefaultAsync(a => a.Id == addressId && a.UserId == userId);

        if (address == null)
        {
            throw new Exception("Address not found");
        }

        _context.Addresses.Remove(address);
        await _context.SaveChangesAsync();

        return true;
    }

    public async Task<AddressResponse> SetDefaultAddressAsync(int userId, int addressId)
    {
        var address = await _context.Addresses
            .FirstOrDefaultAsync(a => a.Id == addressId && a.UserId == userId);

        if (address == null)
        {
            throw new Exception("Address not found");
        }

        // Remove default from other addresses
        var existingAddresses = await _context.Addresses
            .Where(a => a.UserId == userId && a.IsDefault)
            .ToListAsync();

        foreach (var addr in existingAddresses)
        {
            addr.IsDefault = false;
        }

        address.IsDefault = true;
        await _context.SaveChangesAsync();

        return await GetAddressByIdAsync(userId, addressId);
    }
}

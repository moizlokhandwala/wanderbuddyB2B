using Microsoft.EntityFrameworkCore;
using WanderBuddy.Backend.Data;
using WanderBuddy.Backend.Models;

namespace WanderBuddy.Backend.Services;

public class TripService : ITripService
{
    private readonly WanderBuddyDbContext _context;
    private readonly ILogger<TripService> _logger;

    public TripService(WanderBuddyDbContext context, ILogger<TripService> logger)
    {
        _context = context;
        _logger = logger;
    }

    public async Task<IEnumerable<Trip>> GetAllTripsAsync()
    {
        return await _context.Trips
            .Include(t => t.Customer)
            .Include(t => t.Vendor)
            .Include(t => t.Itineraries)
            .OrderByDescending(t => t.CreatedAt)
            .ToListAsync();
    }

    public async Task<Trip?> GetTripByIdAsync(int id)
    {
        return await _context.Trips
            .Include(t => t.Customer)
            .Include(t => t.Vendor)
            .Include(t => t.Itineraries)
            .Include(t => t.TripPreferences)
            .FirstOrDefaultAsync(t => t.Id == id);
    }

    public async Task<Trip> CreateTripAsync(Trip trip)
    {
        trip.CreatedAt = DateTime.UtcNow;
        _context.Trips.Add(trip);
        await _context.SaveChangesAsync();
        return trip;
    }

    public async Task<Trip?> UpdateTripAsync(int id, Trip trip)
    {
        var existingTrip = await _context.Trips.FindAsync(id);
        if (existingTrip == null) return null;

        existingTrip.Title = trip.Title;
        existingTrip.Description = trip.Description;
        existingTrip.Destination = trip.Destination;
        existingTrip.StartDate = trip.StartDate;
        existingTrip.EndDate = trip.EndDate;
        existingTrip.TotalValue = trip.TotalValue;
        existingTrip.AmountPaid = trip.AmountPaid;
        existingTrip.Status = trip.Status;
        existingTrip.UpdatedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync();
        return existingTrip;
    }

    public async Task<bool> DeleteTripAsync(int id)
    {
        var trip = await _context.Trips.FindAsync(id);
        if (trip == null) return false;

        _context.Trips.Remove(trip);
        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<IEnumerable<Trip>> GetTripsByCustomerIdAsync(int customerId)
    {
        return await _context.Trips
            .Include(t => t.Itineraries)
            .Where(t => t.CustomerId == customerId)
            .OrderByDescending(t => t.CreatedAt)
            .ToListAsync();
    }

    public async Task<IEnumerable<Trip>> GetTripsByStatusAsync(TripStatus status)
    {
        return await _context.Trips
            .Include(t => t.Customer)
            .Where(t => t.Status == status)
            .OrderByDescending(t => t.CreatedAt)
            .ToListAsync();
    }
}

public class ItineraryService : IItineraryService
{
    private readonly WanderBuddyDbContext _context;
    private readonly ILogger<ItineraryService> _logger;

    public ItineraryService(WanderBuddyDbContext context, ILogger<ItineraryService> logger)
    {
        _context = context;
        _logger = logger;
    }

    public async Task<IEnumerable<Itinerary>> GetItinerariesByTripIdAsync(int tripId)
    {
        return await _context.Itineraries
            .Include(i => i.Vendor)
            .Where(i => i.TripId == tripId)
            .OrderBy(i => i.DayNumber)
            .ThenBy(i => i.OrderInDay)
            .ToListAsync();
    }

    public async Task<Itinerary?> GetItineraryByIdAsync(int id)
    {
        return await _context.Itineraries
            .Include(i => i.Trip)
            .Include(i => i.Vendor)
            .FirstOrDefaultAsync(i => i.Id == id);
    }

    public async Task<Itinerary> CreateItineraryAsync(Itinerary itinerary)
    {
        itinerary.CreatedAt = DateTime.UtcNow;
        _context.Itineraries.Add(itinerary);
        await _context.SaveChangesAsync();
        return itinerary;
    }

    public async Task<Itinerary?> UpdateItineraryAsync(int id, Itinerary itinerary)
    {
        var existing = await _context.Itineraries.FindAsync(id);
        if (existing == null) return null;

        existing.Title = itinerary.Title;
        existing.Description = itinerary.Description;
        existing.Date = itinerary.Date;
        existing.StartTime = itinerary.StartTime;
        existing.EndTime = itinerary.EndTime;
        existing.Location = itinerary.Location;
        existing.Cost = itinerary.Cost;
        existing.Type = itinerary.Type;
        existing.UpdatedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync();
        return existing;
    }

    public async Task<bool> DeleteItineraryAsync(int id)
    {
        var itinerary = await _context.Itineraries.FindAsync(id);
        if (itinerary == null) return false;

        _context.Itineraries.Remove(itinerary);
        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<IEnumerable<Itinerary>> GetItinerariesByDateRangeAsync(DateTime startDate, DateTime endDate)
    {
        return await _context.Itineraries
            .Include(i => i.Trip)
            .Where(i => i.Date >= startDate && i.Date <= endDate)
            .OrderBy(i => i.Date)
            .ToListAsync();
    }
}

public class VendorService : IVendorService
{
    private readonly WanderBuddyDbContext _context;
    private readonly ILogger<VendorService> _logger;

    public VendorService(WanderBuddyDbContext context, ILogger<VendorService> logger)
    {
        _context = context;
        _logger = logger;
    }

    public async Task<IEnumerable<Vendor>> GetAllVendorsAsync()
    {
        return await _context.Vendors
            .Include(v => v.VendorServices)
            .Where(v => v.IsActive)
            .OrderBy(v => v.Name)
            .ToListAsync();
    }

    public async Task<Vendor?> GetVendorByIdAsync(int id)
    {
        return await _context.Vendors
            .Include(v => v.VendorServices)
            .Include(v => v.Trips)
            .FirstOrDefaultAsync(v => v.Id == id);
    }

    public async Task<Vendor> CreateVendorAsync(Vendor vendor)
    {
        vendor.JoinedDate = DateTime.UtcNow;
        vendor.IsActive = true;
        
        _context.Vendors.Add(vendor);
        await _context.SaveChangesAsync();
        return vendor;
    }

    public async Task<Vendor?> UpdateVendorAsync(int id, Vendor vendor)
    {
        var existing = await _context.Vendors.FindAsync(id);
        if (existing == null) return null;

        existing.Name = vendor.Name;
        existing.Email = vendor.Email;
        existing.Phone = vendor.Phone;
        existing.Location = vendor.Location;
        existing.Type = vendor.Type;
        existing.Rating = vendor.Rating;
        existing.CommissionRate = vendor.CommissionRate;
        existing.Description = vendor.Description;
        existing.Website = vendor.Website;

        await _context.SaveChangesAsync();
        return existing;
    }

    public async Task<bool> DeleteVendorAsync(int id)
    {
        var vendor = await _context.Vendors.FindAsync(id);
        if (vendor == null) return false;

        vendor.IsActive = false; // Soft delete
        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<IEnumerable<Vendor>> GetVendorsByTypeAsync(VendorType type)
    {
        return await _context.Vendors
            .Where(v => v.Type == type && v.IsActive)
            .OrderBy(v => v.Name)
            .ToListAsync();
    }

    public async Task<IEnumerable<Vendor>> SearchVendorsAsync(string searchTerm)
    {
        return await _context.Vendors
            .Where(v => v.IsActive && 
                       (v.Name.Contains(searchTerm) || 
                        v.Location.Contains(searchTerm) ||
                        (v.Description != null && v.Description.Contains(searchTerm))))
            .OrderBy(v => v.Name)
            .ToListAsync();
    }
}
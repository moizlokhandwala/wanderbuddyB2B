using WanderBuddy.Backend.Models;

namespace WanderBuddy.Backend.Services;

public interface ITripService
{
    Task<IEnumerable<Trip>> GetAllTripsAsync();
    Task<Trip?> GetTripByIdAsync(int id);
    Task<Trip> CreateTripAsync(Trip trip);
    Task<Trip?> UpdateTripAsync(int id, Trip trip);
    Task<bool> DeleteTripAsync(int id);
    Task<IEnumerable<Trip>> GetTripsByCustomerIdAsync(int customerId);
    Task<IEnumerable<Trip>> GetTripsByStatusAsync(TripStatus status);
}

public interface IItineraryService
{
    Task<IEnumerable<Itinerary>> GetItinerariesByTripIdAsync(int tripId);
    Task<Itinerary?> GetItineraryByIdAsync(int id);
    Task<Itinerary> CreateItineraryAsync(Itinerary itinerary);
    Task<Itinerary?> UpdateItineraryAsync(int id, Itinerary itinerary);
    Task<bool> DeleteItineraryAsync(int id);
    Task<IEnumerable<Itinerary>> GetItinerariesByDateRangeAsync(DateTime startDate, DateTime endDate);
}

public interface IVendorService
{
    Task<IEnumerable<Vendor>> GetAllVendorsAsync();
    Task<Vendor?> GetVendorByIdAsync(int id);
    Task<Vendor> CreateVendorAsync(Vendor vendor);
    Task<Vendor?> UpdateVendorAsync(int id, Vendor vendor);
    Task<bool> DeleteVendorAsync(int id);
    Task<IEnumerable<Vendor>> GetVendorsByTypeAsync(VendorType type);
    Task<IEnumerable<Vendor>> SearchVendorsAsync(string searchTerm);
}
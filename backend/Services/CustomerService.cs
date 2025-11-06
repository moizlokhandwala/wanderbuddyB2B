using Microsoft.EntityFrameworkCore;
using WanderBuddy.Backend.Data;
using WanderBuddy.Backend.Models;

namespace WanderBuddy.Backend.Services;

public class CustomerService : ICustomerService
{
    private readonly WanderBuddyDbContext _context;
    private readonly ILogger<CustomerService> _logger;

    public CustomerService(WanderBuddyDbContext context, ILogger<CustomerService> logger)
    {
        _context = context;
        _logger = logger;
    }

    public async Task<IEnumerable<Customer>> GetAllCustomersAsync()
    {
        try
        {
            return await _context.Customers
                .Include(c => c.Trips)
                .Include(c => c.CustomerPreferences)
                .OrderByDescending(c => c.JoinedDate)
                .ToListAsync();
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error retrieving all customers");
            throw;
        }
    }

    public async Task<Customer?> GetCustomerByIdAsync(int id)
    {
        try
        {
            return await _context.Customers
                .Include(c => c.Trips)
                    .ThenInclude(t => t.Itineraries)
                .Include(c => c.CustomerPreferences)
                .FirstOrDefaultAsync(c => c.Id == id);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error retrieving customer with ID {CustomerId}", id);
            throw;
        }
    }

    public async Task<Customer> CreateCustomerAsync(Customer customer)
    {
        try
        {
            customer.JoinedDate = DateTime.UtcNow;
            customer.Status = CustomerStatus.Active;
            
            _context.Customers.Add(customer);
            await _context.SaveChangesAsync();
            
            _logger.LogInformation("Created new customer with ID {CustomerId}", customer.Id);
            return customer;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error creating customer");
            throw;
        }
    }

    public async Task<Customer?> UpdateCustomerAsync(int id, Customer customer)
    {
        try
        {
            var existingCustomer = await _context.Customers.FindAsync(id);
            if (existingCustomer == null)
            {
                return null;
            }

            existingCustomer.Name = customer.Name;
            existingCustomer.Email = customer.Email;
            existingCustomer.Phone = customer.Phone;
            existingCustomer.Location = customer.Location;
            existingCustomer.Preferences = customer.Preferences;
            existingCustomer.Notes = customer.Notes;
            existingCustomer.Status = customer.Status;

            await _context.SaveChangesAsync();
            
            _logger.LogInformation("Updated customer with ID {CustomerId}", id);
            return existingCustomer;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error updating customer with ID {CustomerId}", id);
            throw;
        }
    }

    public async Task<bool> DeleteCustomerAsync(int id)
    {
        try
        {
            var customer = await _context.Customers.FindAsync(id);
            if (customer == null)
            {
                return false;
            }

            _context.Customers.Remove(customer);
            await _context.SaveChangesAsync();
            
            _logger.LogInformation("Deleted customer with ID {CustomerId}", id);
            return true;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error deleting customer with ID {CustomerId}", id);
            throw;
        }
    }

    public async Task<IEnumerable<Customer>> SearchCustomersAsync(string searchTerm)
    {
        try
        {
            return await _context.Customers
                .Include(c => c.Trips)
                .Where(c => c.Name.Contains(searchTerm) || 
                           c.Email.Contains(searchTerm) || 
                           c.Location.Contains(searchTerm))
                .OrderByDescending(c => c.JoinedDate)
                .ToListAsync();
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error searching customers with term {SearchTerm}", searchTerm);
            throw;
        }
    }

    public async Task<CustomerStats> GetCustomerStatsAsync()
    {
        try
        {
            var customers = await _context.Customers.Include(c => c.Trips).ToListAsync();
            
            return new CustomerStats
            {
                TotalCustomers = customers.Count,
                TotalRevenue = customers.Sum(c => c.TotalSpent),
                AverageRating = customers.Where(c => c.Rating.HasValue).Average(c => c.Rating ?? 0),
                TotalTrips = customers.Sum(c => c.TripCount),
                ActiveCustomers = customers.Count(c => c.Status == CustomerStatus.Active),
                VipCustomers = customers.Count(c => c.Status == CustomerStatus.VIP)
            };
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error calculating customer statistics");
            throw;
        }
    }
}
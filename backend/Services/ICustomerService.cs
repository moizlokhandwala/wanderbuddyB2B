using WanderBuddy.Backend.Models;

namespace WanderBuddy.Backend.Services;

public interface ICustomerService
{
    Task<IEnumerable<Customer>> GetAllCustomersAsync();
    Task<Customer?> GetCustomerByIdAsync(int id);
    Task<Customer> CreateCustomerAsync(Customer customer);
    Task<Customer?> UpdateCustomerAsync(int id, Customer customer);
    Task<bool> DeleteCustomerAsync(int id);
    Task<IEnumerable<Customer>> SearchCustomersAsync(string searchTerm);
    Task<CustomerStats> GetCustomerStatsAsync();
}

public class CustomerStats
{
    public int TotalCustomers { get; set; }
    public decimal TotalRevenue { get; set; }
    public double AverageRating { get; set; }
    public int TotalTrips { get; set; }
    public int ActiveCustomers { get; set; }
    public int VipCustomers { get; set; }
}
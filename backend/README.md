# WanderBuddy B2B Backend

A .NET 8 Web API backend for the WanderBuddy B2B travel platform.

## Features

- **RESTful API** with full CRUD operations
- **Entity Framework Core** with SQLite database
- **Swagger/OpenAPI** documentation
- **Dependency Injection** architecture
- **Logging** with Serilog
- **CORS** support for frontend integration
- **Data Transfer Objects (DTOs)** for clean API contracts
- **Comprehensive error handling**

## Project Structure

```
backend/
├── Controllers/           # API Controllers
│   ├── CustomersController.cs
│   └── TripsController.cs
├── Data/                 # Database Context
│   └── WanderBuddyDbContext.cs
├── DTOs/                 # Data Transfer Objects
│   └── ApiDtos.cs
├── Models/               # Entity Models
│   ├── Customer.cs
│   ├── Trip.cs
│   ├── Itinerary.cs
│   ├── Vendor.cs
│   └── ...
├── Services/             # Business Logic
│   ├── ICustomerService.cs
│   ├── CustomerService.cs
│   └── ...
├── Program.cs            # Application Entry Point
├── appsettings.json      # Configuration
└── WanderBuddy.Backend.csproj
```

## Getting Started

### Prerequisites

- .NET 8 SDK
- Visual Studio 2022 or VS Code
- SQLite (included with .NET)

### Installation

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Restore NuGet packages:**
   ```bash
   dotnet restore
   ```

3. **Update the database:**
   ```bash
   dotnet ef database update
   ```

4. **Run the application:**
   ```bash
   dotnet run
   ```

The API will be available at:
- **HTTP**: `http://localhost:5000`
- **HTTPS**: `https://localhost:5001`
- **Swagger UI**: `https://localhost:5001/` (root path)

## API Endpoints

### Customers
- `GET /api/customers` - Get all customers
- `GET /api/customers/{id}` - Get customer by ID
- `POST /api/customers` - Create new customer
- `PUT /api/customers/{id}` - Update customer
- `DELETE /api/customers/{id}` - Delete customer
- `GET /api/customers/search?searchTerm={term}` - Search customers
- `GET /api/customers/stats` - Get customer statistics

### Trips
- `GET /api/trips` - Get all trips
- `GET /api/trips/{id}` - Get trip by ID
- `POST /api/trips` - Create new trip
- `PUT /api/trips/{id}` - Update trip
- `DELETE /api/trips/{id}` - Delete trip
- `GET /api/trips/customer/{customerId}` - Get trips by customer

### Vendors
- `GET /api/vendors` - Get all vendors
- `GET /api/vendors/{id}` - Get vendor by ID
- `POST /api/vendors` - Create new vendor
- `GET /api/vendors/search?searchTerm={term}` - Search vendors

## Database Models

### Customer
- Basic information (name, email, phone, location)
- Travel preferences
- Trip history and statistics
- Rating and status tracking

### Trip
- Trip details (title, destination, dates)
- Financial tracking (total value, amount paid)
- Status management (planning, confirmed, in progress, completed)
- Customer and vendor relationships

### Itinerary
- Day-by-day trip planning
- Activity details with location and timing
- Cost tracking and vendor associations
- GPS coordinates for mapping

### Vendor
- Service provider information
- Rating and commission tracking
- Service catalog management
- Contact and business details

## Configuration

The application uses `appsettings.json` for configuration:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Data Source=wanderbuddy.db"
  },
  "ApiSettings": {
    "Version": "1.0.0",
    "Environment": "Development",
    "MaxPageSize": 100,
    "DefaultPageSize": 20
  }
}
```

## Development

### Adding New Features

1. **Create/Update Models** in the `Models/` folder
2. **Update DbContext** to include new entities
3. **Create Services** for business logic
4. **Add Controllers** for API endpoints
5. **Create DTOs** for clean API contracts
6. **Update Database** with migrations

### Running Migrations

```bash
# Create a new migration
dotnet ef migrations add YourMigrationName

# Update the database
dotnet ef database update
```

### Testing

The API includes Swagger UI for testing endpoints:
- Navigate to `https://localhost:5001/` when running
- All endpoints are documented with request/response schemas
- Built-in testing interface for API calls

## Integration with Frontend

The backend is configured with CORS to allow requests from:
- `http://localhost:3000` (Next.js development server)
- `https://localhost:3000`

API responses follow RESTful conventions with proper HTTP status codes and error handling.

## Logging

The application uses Serilog for structured logging:
- Console output for development
- File logging to `logs/` directory
- Configurable log levels per component

## Next Steps

1. **Authentication & Authorization** - Add JWT tokens and user roles
2. **Caching** - Implement Redis for performance
3. **File Upload** - Add support for images and documents
4. **Email Services** - Customer notifications and confirmations
5. **Payment Integration** - Stripe or PayPal integration
6. **Real-time Features** - SignalR for live updates
7. **API Versioning** - Support multiple API versions
8. **Rate Limiting** - Protect against abuse
9. **Health Checks** - Monitor application status
10. **Docker Support** - Containerization for deployment
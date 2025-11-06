using Microsoft.EntityFrameworkCore;
using WanderBuddy.Backend.Data;
using WanderBuddy.Backend.DTOs;
using WanderBuddy.Backend.Models;
using BCrypt.Net;

namespace WanderBuddy.Backend.Services
{
    public interface IAuthService
    {
        Task<AuthResponseDto?> RegisterAsync(AgentRegistrationDto registrationDto);
        Task<AuthResponseDto?> LoginAsync(AgentLoginDto loginDto);
        Task<AgentProfileDto?> GetAgentProfileAsync(int agentId);
        Task<bool> EmailExistsAsync(string email);
    }

    public class AuthService : IAuthService
    {
        private readonly WanderBuddyDbContext _context;
        private readonly IJwtService _jwtService;

        public AuthService(WanderBuddyDbContext context, IJwtService jwtService)
        {
            _context = context;
            _jwtService = jwtService;
        }

        public async Task<AuthResponseDto?> RegisterAsync(AgentRegistrationDto registrationDto)
        {
            // Check if email already exists
            if (await EmailExistsAsync(registrationDto.Email))
            {
                return null; // Email already exists
            }

            // Hash password
            var passwordHash = BCrypt.Net.BCrypt.HashPassword(registrationDto.Password);

            // Create new agent
            var agent = new Agent
            {
                AgentName = registrationDto.AgentName,
                Email = registrationDto.Email.ToLowerInvariant(),
                PasswordHash = passwordHash,
                Phone = registrationDto.Phone,
                CompanyName = registrationDto.CompanyName,
                Location = registrationDto.Location,
                Bio = registrationDto.Bio,
                IsActive = true,
                IsEmailVerified = false,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            };

            _context.Agents.Add(agent);
            await _context.SaveChangesAsync();

            // Generate JWT token
            var token = _jwtService.GenerateToken(agent);

            return new AuthResponseDto
            {
                Token = token,
                Agent = MapToAgentProfileDto(agent),
                Expires = DateTime.UtcNow.AddMinutes(60) // Match with JWT expiration
            };
        }

        public async Task<AuthResponseDto?> LoginAsync(AgentLoginDto loginDto)
        {
            // Find agent by email
            var agent = await _context.Agents
                .FirstOrDefaultAsync(a => a.Email == loginDto.Email.ToLowerInvariant() && a.IsActive);

            if (agent == null)
            {
                return null; // Agent not found or inactive
            }

            // Verify password
            if (!BCrypt.Net.BCrypt.Verify(loginDto.Password, agent.PasswordHash))
            {
                return null; // Invalid password
            }

            // Update last login
            agent.LastLoginAt = DateTime.UtcNow;
            agent.UpdatedAt = DateTime.UtcNow;
            await _context.SaveChangesAsync();

            // Generate JWT token
            var token = _jwtService.GenerateToken(agent);

            return new AuthResponseDto
            {
                Token = token,
                Agent = MapToAgentProfileDto(agent),
                Expires = DateTime.UtcNow.AddMinutes(60) // Match with JWT expiration
            };
        }

        public async Task<AgentProfileDto?> GetAgentProfileAsync(int agentId)
        {
            var agent = await _context.Agents
                .FirstOrDefaultAsync(a => a.Id == agentId && a.IsActive);

            return agent != null ? MapToAgentProfileDto(agent) : null;
        }

        public async Task<bool> EmailExistsAsync(string email)
        {
            return await _context.Agents
                .AnyAsync(a => a.Email == email.ToLowerInvariant());
        }

        private static AgentProfileDto MapToAgentProfileDto(Agent agent)
        {
            return new AgentProfileDto
            {
                Id = agent.Id,
                AgentName = agent.AgentName,
                Email = agent.Email,
                Phone = agent.Phone,
                CompanyName = agent.CompanyName,
                Location = agent.Location,
                Bio = agent.Bio,
                ProfileImageUrl = agent.ProfileImageUrl,
                IsActive = agent.IsActive,
                IsEmailVerified = agent.IsEmailVerified,
                CreatedAt = agent.CreatedAt,
                LastLoginAt = agent.LastLoginAt
            };
        }
    }
}
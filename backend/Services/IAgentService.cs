using WanderBuddy.Backend.DTOs;
using WanderBuddy.Backend.Models;

namespace WanderBuddy.Backend.Services
{
    public interface IAgentService
    {
        Task<AgentResponseDto?> GetAgentByIdAsync(int id);
        Task<AgentResponseDto> GetAgentByEmailAsync(string email);
        Task<AgentResponseDto> UpdateAgentAsync(int id, UpdateAgentProfileDto agentDto);
        Task<bool> ChangePasswordAsync(int agentId, ChangePasswordDto changePasswordDto);
        Task<string> UpdateProfileImageAsync(int agentId, IFormFile file, string webRootPath);
        Task<int> GetAgentCustomerCountAsync(int agentId);
        Task<int> GetAgentTripCountAsync(int agentId);
    }
}

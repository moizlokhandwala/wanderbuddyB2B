using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using WanderBuddy.Backend.DTOs;
using WanderBuddy.Backend.Services;

namespace WanderBuddy.Backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _authService;
        private readonly ILogger<AuthController> _logger;

        public AuthController(IAuthService authService, ILogger<AuthController> logger)
        {
            _authService = authService;
            _logger = logger;
        }

        [HttpPost("register")]
        public async Task<ActionResult<AuthResponseDto>> Register([FromBody] AgentRegistrationDto registrationDto)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(ModelState);
                }

                var result = await _authService.RegisterAsync(registrationDto);
                
                if (result == null)
                {
                    return BadRequest(new { message = "Email already exists or registration failed" });
                }

                _logger.LogInformation("Agent registered successfully: {Email}", registrationDto.Email);
                return Ok(result);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error during agent registration: {Email}", registrationDto.Email);
                return StatusCode(500, new { message = "Internal server error during registration" });
            }
        }

        [HttpPost("login")]
        public async Task<ActionResult<AuthResponseDto>> Login([FromBody] AgentLoginDto loginDto)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(ModelState);
                }

                var result = await _authService.LoginAsync(loginDto);
                
                if (result == null)
                {
                    return Unauthorized(new { message = "Invalid email or password" });
                }

                _logger.LogInformation("Agent logged in successfully: {Email}", loginDto.Email);
                return Ok(result);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error during agent login: {Email}", loginDto.Email);
                return StatusCode(500, new { message = "Internal server error during login" });
            }
        }

        [HttpGet("profile")]
        [Authorize]
        public async Task<ActionResult<AgentProfileDto>> GetProfile()
        {
            try
            {
                var agentIdClaim = User.FindFirst("agent_id")?.Value;
                
                if (!int.TryParse(agentIdClaim, out int agentId))
                {
                    return Unauthorized(new { message = "Invalid token" });
                }

                var profile = await _authService.GetAgentProfileAsync(agentId);
                
                if (profile == null)
                {
                    return NotFound(new { message = "Agent profile not found" });
                }

                return Ok(profile);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error retrieving agent profile");
                return StatusCode(500, new { message = "Internal server error" });
            }
        }

        [HttpPost("check-email")]
        public async Task<ActionResult> CheckEmailExists([FromBody] EmailCheckDto emailDto)
        {
            try
            {
                var exists = await _authService.EmailExistsAsync(emailDto.Email);
                return Ok(new { exists });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error checking email existence: {Email}", emailDto.Email);
                return StatusCode(500, new { message = "Internal server error" });
            }
        }

        [HttpPost("logout")]
        [Authorize]
        public ActionResult Logout()
        {
            // For JWT tokens, logout is handled client-side by removing the token
            // Server-side logout would require token blacklisting which is more complex
            return Ok(new { message = "Logged out successfully" });
        }
    }

    public class EmailCheckDto
    {
        public string Email { get; set; } = string.Empty;
    }
}
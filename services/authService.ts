import { AgentRegistrationDto, AgentLoginDto, AuthResponseDto, AgentProfileDto, ApiError } from '@/types/auth';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

class AuthService {
  private token: string | null = null;

  constructor() {
    // Initialize token from localStorage if available
    if (typeof window !== 'undefined') {
      this.token = localStorage.getItem('auth_token');
    }
  }

  private async makeRequest<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<{ data?: T; error?: ApiError }> {
    try {
      const url = `${API_BASE_URL}${endpoint}`;
      console.log('AuthService: Making request to:', url);
      
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        ...options.headers as Record<string, string>,
      };

      // Add auth token if available
      if (this.token) {
        headers.Authorization = `Bearer ${this.token}`;
      }

      console.log('AuthService: Request headers:', headers);
      console.log('AuthService: Request options:', options);

      const response = await fetch(url, {
        ...options,
        headers,
      });

      console.log('AuthService: Response status:', response.status);
      console.log('AuthService: Response ok:', response.ok);

      const responseData = await response.json();

      if (!response.ok) {
        return {
          error: {
            message: responseData.message || 'An error occurred',
            errors: responseData.errors,
          },
        };
      }

      return { data: responseData };
    } catch (error) {
      console.error('AuthService: Request failed:', error);
      return {
        error: {
          message: error instanceof Error ? error.message : 'Network error occurred',
        },
      };
    }
  }

  async register(registrationData: AgentRegistrationDto): Promise<{ success: boolean; data?: AuthResponseDto; error?: string }> {
    const result = await this.makeRequest<AuthResponseDto>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(registrationData),
    });

    if (result.error) {
      return {
        success: false,
        error: result.error.message,
      };
    }

    if (result.data) {
      this.setAuthData(result.data);
      return {
        success: true,
        data: result.data,
      };
    }

    return {
      success: false,
      error: 'Registration failed',
    };
  }

  async login(credentials: AgentLoginDto): Promise<{ success: boolean; data?: AuthResponseDto; error?: string }> {
    const result = await this.makeRequest<AuthResponseDto>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });

    if (result.error) {
      return {
        success: false,
        error: result.error.message,
      };
    }

    if (result.data) {
      this.setAuthData(result.data);
      return {
        success: true,
        data: result.data,
      };
    }

    return {
      success: false,
      error: 'Login failed',
    };
  }

  async getProfile(): Promise<{ success: boolean; data?: AgentProfileDto; error?: string }> {
    if (!this.token) {
      return {
        success: false,
        error: 'No authentication token',
      };
    }

    const result = await this.makeRequest<AgentProfileDto>('/auth/profile');

    if (result.error) {
      // If token is invalid, clear it
      if (result.error.message.includes('Invalid token') || result.error.message.includes('Unauthorized')) {
        this.clearAuthData();
      }
      return {
        success: false,
        error: result.error.message,
      };
    }

    return {
      success: true,
      data: result.data,
    };
  }

  async checkEmailExists(email: string): Promise<{ exists: boolean; error?: string }> {
    const result = await this.makeRequest<{ exists: boolean }>('/auth/check-email', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });

    if (result.error) {
      return {
        exists: false,
        error: result.error.message,
      };
    }

    return {
      exists: result.data?.exists || false,
    };
  }

  logout(): void {
    this.clearAuthData();
  }

  private setAuthData(authResponse: AuthResponseDto): void {
    this.token = authResponse.token;
    
    if (typeof window !== 'undefined') {
      localStorage.setItem('auth_token', authResponse.token);
      localStorage.setItem('agent_profile', JSON.stringify(authResponse.agent));
      localStorage.setItem('token_expires', authResponse.expires);
      
      // Also set a cookie for middleware to access
      document.cookie = `wanderbuddy_agent_token=${authResponse.token}; path=/; max-age=${24 * 60 * 60}; SameSite=Lax`;
    }
  }

  private clearAuthData(): void {
    this.token = null;
    
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('agent_profile');
      localStorage.removeItem('token_expires');
      
      // Also clear the cookie
      document.cookie = 'wanderbuddy_agent_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    }
  }

  getStoredAgent(): AgentProfileDto | null {
    if (typeof window === 'undefined') return null;
    
    const storedAgent = localStorage.getItem('agent_profile');
    return storedAgent ? JSON.parse(storedAgent) : null;
  }

  getStoredToken(): string | null {
    if (typeof window === 'undefined') return null;
    
    return localStorage.getItem('auth_token');
  }

  isTokenExpired(): boolean {
    if (typeof window === 'undefined') return true;
    
    const expiresStr = localStorage.getItem('token_expires');
    if (!expiresStr) return true;
    
    const expires = new Date(expiresStr);
    return expires <= new Date();
  }

  isAuthenticated(): boolean {
    return !!(this.token && !this.isTokenExpired());
  }
}

export const authService = new AuthService();
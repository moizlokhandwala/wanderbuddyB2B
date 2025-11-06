// Frontend types matching backend DTOs
export interface AgentRegistrationDto {
  agentName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone?: string;
  companyName?: string;
  location?: string;
  bio?: string;
}

export interface AgentLoginDto {
  email: string;
  password: string;
}

export interface AgentProfileDto {
  id: number;
  agentName: string;
  email: string;
  phone?: string;
  companyName?: string;
  location?: string;
  bio?: string;
  profileImageUrl?: string;
  isActive: boolean;
  isEmailVerified: boolean;
  createdAt: string;
  lastLoginAt?: string;
}

export interface AuthResponseDto {
  token: string;
  agent: AgentProfileDto;
  expires: string;
}

export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
}

export interface AuthContextType {
  agent: AgentProfileDto | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: AgentLoginDto) => Promise<{ success: boolean; error?: string }>;
  register: (data: AgentRegistrationDto) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  refreshProfile: () => Promise<void>;
}
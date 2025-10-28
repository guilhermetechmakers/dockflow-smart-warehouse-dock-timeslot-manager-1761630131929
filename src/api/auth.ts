import apiClient from './client';
import type { 
  AuthResponse, 
  SignInInput, 
  SignUpInput, 
  PasswordResetRequest, 
  PasswordResetConfirm,
  EmailVerification,
  TwoFactorSetup,
  TwoFactorVerify,
  User
} from '@/types';

export const authApi = {
  // Sign in with email and password
  signIn: async (credentials: SignInInput): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/auth/login', credentials);
    
    // Store auth tokens
    if (response.data.token) {
      localStorage.setItem('auth_token', response.data.token);
    }
    if (response.data.refresh_token) {
      localStorage.setItem('refresh_token', response.data.refresh_token);
    }
    
    return response.data;
  },

  // Sign up with email and password
  signUp: async (credentials: SignUpInput): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/auth/register', credentials);
    
    // Store tokens on signup
    if (response.data.token) {
      localStorage.setItem('auth_token', response.data.token);
    }
    if (response.data.refresh_token) {
      localStorage.setItem('refresh_token', response.data.refresh_token);
    }
    
    return response.data;
  },

  // Sign out
  signOut: async (): Promise<void> => {
    await apiClient.post('/auth/logout');
    localStorage.removeItem('auth_token');
    localStorage.removeItem('refresh_token');
  },

  // Get current user
  getCurrentUser: async (): Promise<User> => {
    const response = await apiClient.get<User>('/auth/me');
    return response.data;
  },

  // Refresh auth token
  refreshToken: async (): Promise<AuthResponse> => {
    const refreshToken = localStorage.getItem('refresh_token');
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }
    
    const response = await apiClient.post<AuthResponse>('/auth/refresh', {
      refresh_token: refreshToken
    });
    
    if (response.data.token) {
      localStorage.setItem('auth_token', response.data.token);
    }
    if (response.data.refresh_token) {
      localStorage.setItem('refresh_token', response.data.refresh_token);
    }
    
    return response.data;
  },

  // Password reset - send reset email
  requestPasswordReset: async (data: PasswordResetRequest): Promise<void> => {
    await apiClient.post('/auth/forgot-password', data);
  },

  // Update password with reset token
  resetPassword: async (data: PasswordResetConfirm): Promise<void> => {
    await apiClient.post('/auth/reset-password', data);
  },

  // Verify email with token
  verifyEmail: async (data: EmailVerification): Promise<void> => {
    await apiClient.post('/auth/verify-email', data);
  },

  // Resend email verification
  resendVerification: async (): Promise<void> => {
    await apiClient.post('/auth/resend-verification');
  },

  // Two-factor authentication setup
  setupTwoFactor: async (): Promise<TwoFactorSetup> => {
    const response = await apiClient.post<TwoFactorSetup>('/auth/2fa/setup');
    return response.data;
  },

  // Verify two-factor authentication
  verifyTwoFactor: async (data: TwoFactorVerify): Promise<void> => {
    await apiClient.post('/auth/2fa/verify', data);
  },

  // Disable two-factor authentication
  disableTwoFactor: async (data: TwoFactorVerify): Promise<void> => {
    await apiClient.post('/auth/2fa/disable', data);
  },

  // Change password
  changePassword: async (data: {
    current_password: string;
    new_password: string;
    confirm_password: string;
  }): Promise<void> => {
    await apiClient.post('/auth/change-password', data);
  },

  // Update profile
  updateProfile: async (data: Partial<User>): Promise<User> => {
    const response = await apiClient.put<User>('/auth/profile', data);
    return response.data;
  }
};

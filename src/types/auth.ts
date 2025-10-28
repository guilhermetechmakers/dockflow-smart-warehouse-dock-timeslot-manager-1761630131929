export interface User {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
  role: UserRole;
  warehouse_id?: string;
  created_at: string;
  updated_at: string;
  last_login_at?: string;
  is_verified: boolean;
  is_active: boolean;
}

export type UserRole = 'admin' | 'manager' | 'operator' | 'viewer';

export interface SignInInput {
  email: string;
  password: string;
  remember_me?: boolean;
}

export interface SignUpInput {
  email: string;
  password: string;
  full_name: string;
  warehouse_id?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  refresh_token: string;
  expires_at: string;
}

export interface PasswordResetRequest {
  email: string;
}

export interface PasswordResetConfirm {
  token: string;
  password: string;
  confirm_password: string;
}

export interface EmailVerification {
  token: string;
}

export interface TwoFactorSetup {
  secret: string;
  qr_code: string;
}

export interface TwoFactorVerify {
  code: string;
}

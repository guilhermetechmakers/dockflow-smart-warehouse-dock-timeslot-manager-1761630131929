import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { authApi } from '@/api/auth';
import { toast } from 'sonner';
import type { 
  SignInInput, 
  SignUpInput, 
  PasswordResetRequest, 
  PasswordResetConfirm,
  EmailVerification,
  TwoFactorSetup,
  TwoFactorVerify,
  User
} from '@/types';

// Query keys
export const authKeys = {
  user: ['auth', 'user'] as const,
};

// Get current user
export const useCurrentUser = () => {
  return useQuery({
    queryKey: authKeys.user,
    queryFn: authApi.getCurrentUser,
    retry: false,
    staleTime: 1000 * 60 * 10, // 10 minutes
    enabled: !!localStorage.getItem('auth_token'),
  });
};

// Sign in mutation
export const useSignIn = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authApi.signIn,
    onSuccess: (data) => {
      // Update the user in the cache
      if (data.user) {
        queryClient.setQueryData(authKeys.user, data.user);
      }
      
      toast.success('Signed in successfully!');
    },
    onError: (error: any) => {
      toast.error(`Sign in failed: ${error.message}`);
    },
  });
};

// Sign up mutation
export const useSignUp = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authApi.signUp,
    onSuccess: (data) => {
      // Update the user in the cache
      if (data.user) {
        queryClient.setQueryData(authKeys.user, data.user);
      }
      
      toast.success('Account created successfully!');
    },
    onError: (error: any) => {
      toast.error(`Sign up failed: ${error.message}`);
    },
  });
};

// Sign out mutation
export const useSignOut = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authApi.signOut,
    onSuccess: () => {
      // Clear all cached data
      queryClient.clear();
      
      toast.success('Signed out successfully!');
    },
    onError: (error: any) => {
      toast.error(`Sign out failed: ${error.message}`);
    },
  });
};

// Password reset request mutation
export const usePasswordResetRequest = () => {
  return useMutation({
    mutationFn: authApi.requestPasswordReset,
    onSuccess: () => {
      toast.success('Password reset email sent! Check your inbox.');
    },
    onError: (error: any) => {
      toast.error(`Password reset failed: ${error.message}`);
    },
  });
};

// Password reset confirm mutation
export const usePasswordResetConfirm = () => {
  return useMutation({
    mutationFn: authApi.resetPassword,
    onSuccess: () => {
      toast.success('Password reset successfully! You can now sign in.');
    },
    onError: (error: any) => {
      toast.error(`Password reset failed: ${error.message}`);
    },
  });
};

// Email verification mutation
export const useEmailVerification = () => {
  return useMutation({
    mutationFn: authApi.verifyEmail,
    onSuccess: () => {
      toast.success('Email verified successfully!');
    },
    onError: (error: any) => {
      toast.error(`Email verification failed: ${error.message}`);
    },
  });
};

// Resend verification mutation
export const useResendVerification = () => {
  return useMutation({
    mutationFn: authApi.resendVerification,
    onSuccess: () => {
      toast.success('Verification email sent!');
    },
    onError: (error: any) => {
      toast.error(`Failed to send verification email: ${error.message}`);
    },
  });
};

// Two-factor setup mutation
export const useTwoFactorSetup = () => {
  return useMutation({
    mutationFn: authApi.setupTwoFactor,
    onError: (error: any) => {
      toast.error(`Two-factor setup failed: ${error.message}`);
    },
  });
};

// Two-factor verify mutation
export const useTwoFactorVerify = () => {
  return useMutation({
    mutationFn: authApi.verifyTwoFactor,
    onSuccess: () => {
      toast.success('Two-factor authentication enabled!');
    },
    onError: (error: any) => {
      toast.error(`Two-factor verification failed: ${error.message}`);
    },
  });
};

// Disable two-factor mutation
export const useDisableTwoFactor = () => {
  return useMutation({
    mutationFn: authApi.disableTwoFactor,
    onSuccess: () => {
      toast.success('Two-factor authentication disabled!');
    },
    onError: (error: any) => {
      toast.error(`Failed to disable two-factor: ${error.message}`);
    },
  });
};

// Change password mutation
export const useChangePassword = () => {
  return useMutation({
    mutationFn: authApi.changePassword,
    onSuccess: () => {
      toast.success('Password changed successfully!');
    },
    onError: (error: any) => {
      toast.error(`Password change failed: ${error.message}`);
    },
  });
};

// Update profile mutation
export const useUpdateProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authApi.updateProfile,
    onSuccess: (updatedUser) => {
      // Update the user in the cache
      queryClient.setQueryData(authKeys.user, updatedUser);
      
      toast.success('Profile updated successfully!');
    },
    onError: (error: any) => {
      toast.error(`Profile update failed: ${error.message}`);
    },
  });
};

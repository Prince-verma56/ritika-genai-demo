import { useMutation } from "react-query";
import { login, loginWithGoogle, register, updateProfile } from '@/features/auth/api';
import { useAuthStore } from '@/features/auth/store';
import { useToastStore } from "../stores/toastStore";
import type { User } from '@/types/domain';

export function useAuth() {
  const setSession = useAuthStore((state) => state.setSession);
  const token = useAuthStore((state) => state.token);
  const addToast = useToastStore((state) => state.addToast);

  const loginMutation = useMutation(
    ({ email, password }: { email: string; password: string }) => login(email, password),
    {
      onSuccess: ({ user, token }) => {
        setSession(user, token);
        addToast(`Welcome back, ${user.name}!`, "success");
      },
      onError: (err: any) => {
        const msg = err?.response?.data?.message || "Login failed. Please check your credentials.";
        addToast(msg, "error");
      }
    }
  );

  const registerMutation = useMutation(
    ({ name, email, password }: { name: string; email: string; password: string }) => register(name, email, password),
    {
      onSuccess: ({ user, token }) => {
        setSession(user, token);
        addToast("Account created successfully!", "success");
      },
      onError: (err: any) => {
        const msg = err?.response?.data?.message || "Registration failed. Please try again.";
        addToast(msg, "error");
      }
    }
  );

  const googleLoginMutation = useMutation(
    ({ token, email, name }: { token: string; email?: string; name?: string }) => loginWithGoogle(token, email, name),
    {
      onSuccess: ({ user, token }) => {
        setSession(user, token);
        addToast(`Signed in as ${user.name}`, "success");
      },
      onError: (err: any) => {
        const msg = err?.response?.data?.message || "Google sign-in failed.";
        addToast(msg, "error");
      }
    }
  );

  const updateProfileMutation = useMutation((profile: Partial<User>) => updateProfile(profile), {
    onSuccess: (updatedUser) => {
      setSession(updatedUser, token ?? "");
      addToast("Profile updated successfully!", "success");
    },
    onError: (err: any) => {
      const msg = err?.response?.data?.message || "Failed to update profile.";
      addToast(msg, "error");
    }
  });

  return { loginMutation, registerMutation, googleLoginMutation, updateProfileMutation };
}


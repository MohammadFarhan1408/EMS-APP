import authService from "@/services/authService";
import { AuthCredentials, AuthResponse, User } from "@/types";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

const AUTH_TOKEN_KEY = "ems_auth_token";
const AUTH_USER_KEY = "ems_auth_user";

interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
  isReady: boolean;
  login: (credentials: AuthCredentials) => Promise<void>;
  logout: () => Promise<void>;
  restoreSession: () => Promise<void>;
  updateProfile: (updates: Partial<User>) => Promise<void>;
  setError: (message: string | null) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      loading: false,
      error: null,
      isReady: false,
      setError: (message) => set({ error: message }),
      login: async (credentials) => {
        set({ loading: true, error: null });

        try {
          const response: AuthResponse = await authService.login(credentials);
          await SecureStore.setItemAsync(AUTH_TOKEN_KEY, response.token, {
            keychainAccessible: SecureStore.WHEN_UNLOCKED,
          });
          await AsyncStorage.setItem(
            AUTH_USER_KEY,
            JSON.stringify(response.user),
          );
          set({ user: response.user, token: response.token, loading: false });
        } catch (error) {
          const message =
            error instanceof Error ? error.message : "Unable to sign in.";
          set({ error: message, loading: false });
          throw new Error(message);
        }
      },
      logout: async () => {
        await SecureStore.deleteItemAsync(AUTH_TOKEN_KEY);
        await AsyncStorage.removeItem(AUTH_USER_KEY);
        set({ user: null, token: null });
      },
      updateProfile: async (updates) => {
        set({ loading: true, error: null });
        try {
          const currentUser = get().user;
          if (!currentUser) {
            throw new Error("No active session.");
          }
          const next = { ...currentUser, ...updates };
          await AsyncStorage.setItem(AUTH_USER_KEY, JSON.stringify(next));
          set({ user: next, loading: false });
        } catch (error) {
          const message =
            error instanceof Error
              ? error.message
              : "Unable to update profile.";
          set({ error: message, loading: false });
          throw new Error(message);
        }
      },
      restoreSession: async () => {
        const token = await SecureStore.getItemAsync(AUTH_TOKEN_KEY);
        const userJson = await AsyncStorage.getItem(AUTH_USER_KEY);

        if (token && userJson) {
          try {
            const user: User = JSON.parse(userJson);
            set({ user, token });
          } catch {
            await SecureStore.deleteItemAsync(AUTH_TOKEN_KEY);
            await AsyncStorage.removeItem(AUTH_USER_KEY);
            set({ user: null, token: null });
          }
        }

        set({ isReady: true });
      },
    }),
    {
      name: "ems_auth",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ user: state.user }),
    },
  ),
);

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type UserRole = 'admin' | 'user' | null;

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  balance: number;
  kycVerified: boolean;
  joinDate: string;
  referralCode: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string, referralCode?: string) => Promise<boolean>;
  logout: () => void;
  updateBalance: (amount: number) => void;
  updateUser: (updates: Partial<User>) => void;
}

const demoUsers: Record<string, { password: string; user: User }> = {
  'admin@apex.com': {
    password: 'admin123',
    user: {
      id: 'admin-1',
      email: 'admin@apex.com',
      name: 'System Administrator',
      role: 'admin',
      balance: 0,
      kycVerified: true,
      joinDate: '2024-01-01',
      referralCode: 'ADMIN001',
    },
  },
  'user@apex.com': {
    password: 'user123',
    user: {
      id: 'user-1',
      email: 'user@apex.com',
      name: 'John Investor',
      role: 'user',
      balance: 125000,
      kycVerified: true,
      joinDate: '2024-03-15',
      referralCode: 'USER001',
    },
  },
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true });
        await new Promise((resolve) => setTimeout(resolve, 800));

        const record = demoUsers[email.toLowerCase()];
        if (record && record.password === password) {
          set({ user: record.user, isAuthenticated: true, isLoading: false });
          return true;
        }

        // Auto-create new users
        const newUser: User = {
          id: `user-${Date.now()}`,
          email: email.toLowerCase(),
          name: email.split('@')[0],
          role: 'user',
          balance: 0,
          kycVerified: false,
          joinDate: new Date().toISOString().split('T')[0],
          referralCode: `REF${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
        };
        set({ user: newUser, isAuthenticated: true, isLoading: false });
        return true;
      },

      register: async (name: string, email: string, _password: string, _referralCode?: string) => {
        set({ isLoading: true });
        await new Promise((resolve) => setTimeout(resolve, 800));

        const newUser: User = {
          id: `user-${Date.now()}`,
          email: email.toLowerCase(),
          name,
          role: 'user',
          balance: 0,
          kycVerified: false,
          joinDate: new Date().toISOString().split('T')[0],
          referralCode: `REF${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
        };
        set({ user: newUser, isAuthenticated: true, isLoading: false });
        return true;
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
      },

      updateBalance: (amount: number) => {
        const { user } = get();
        if (user) {
          set({ user: { ...user, balance: user.balance + amount } });
        }
      },

      updateUser: (updates: Partial<User>) => {
        const { user } = get();
        if (user) {
          set({ user: { ...user, ...updates } });
        }
      },
    }),
    {
      name: 'apex-auth',
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
);

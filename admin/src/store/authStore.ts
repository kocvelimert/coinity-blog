import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
  isAuthenticated: boolean;
  login: (id: string, password: string) => boolean;
  logout: () => void;
}

const ADMIN_ID = import.meta.env.VITE_ADMIN_ID || 'admin';
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'password';

// Debug logging (remove after testing)
console.log('Environment variables loaded:');
console.log('VITE_ADMIN_ID:', import.meta.env.VITE_ADMIN_ID);
console.log('VITE_ADMIN_PASSWORD:', import.meta.env.VITE_ADMIN_PASSWORD ? '***' : 'NOT SET');

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      login: (id: string, password: string) => {
        console.log('Login attempt - ID:', id);
        console.log('Expected ID:', ADMIN_ID);
        console.log('Password match:', password === ADMIN_PASSWORD);
        
        const isValid = id === ADMIN_ID && password === ADMIN_PASSWORD;
        if (isValid) {
          set({ isAuthenticated: true });
          console.log('Login successful!');
        } else {
          console.log('Login failed - credentials do not match');
        }
        return isValid;
      },
      logout: () => set({ isAuthenticated: false }),
    }),
    {
      name: 'coinity-admin-auth',
    }
  )
);


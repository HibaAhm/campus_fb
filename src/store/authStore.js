import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authAPI } from '../utils/api';
import { mockUsers, mockPasswords, USE_MOCK_DATA } from '../utils/mockData';

// Note: For persist middleware to work, you may need to install:
// npm install zustand
// The persist middleware is included in zustand v4+

const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (email, password) => {
        set({ isLoading: true, error: null });
        
        // Use mock data if enabled or if API call fails
        if (USE_MOCK_DATA) {
          // Simulate API delay
          await new Promise(resolve => setTimeout(resolve, 500));
          
          const user = mockUsers.find(u => u.email === email);
          const correctPassword = mockPasswords[email];
          
          if (user && password === correctPassword) {
            const token = `mock_token_${user._id}_${Date.now()}`;
            localStorage.setItem('token', token);
            set({
              user,
              token,
              isAuthenticated: true,
              isLoading: false,
              error: null,
            });
            return { success: true };
          } else {
            const errorMessage = 'Invalid email or password';
            set({ isLoading: false, error: errorMessage });
            return { success: false, error: errorMessage };
          }
        }
        
        try {
          const response = await authAPI.login(email, password);
          const { user, token } = response.data;
          localStorage.setItem('token', token);
          set({
            user,
            token,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
          return { success: true };
        } catch (error) {
          // Fallback to mock data if API fails
          const user = mockUsers.find(u => u.email === email);
          const correctPassword = mockPasswords[email];
          
          if (user && password === correctPassword) {
            const token = `mock_token_${user._id}_${Date.now()}`;
            localStorage.setItem('token', token);
            set({
              user,
              token,
              isAuthenticated: true,
              isLoading: false,
              error: null,
            });
            return { success: true };
          }
          
          const errorMessage = error.response?.data?.message || 'Login failed';
          set({ isLoading: false, error: errorMessage });
          return { success: false, error: errorMessage };
        }
      },

      register: async (userData) => {
        set({ isLoading: true, error: null });
        
        // Use mock data if enabled
        if (USE_MOCK_DATA) {
          // Simulate API delay
          await new Promise(resolve => setTimeout(resolve, 500));
          
          // Check if email already exists
          if (mockUsers.find(u => u.email === userData.email)) {
            const errorMessage = 'Email already registered';
            set({ isLoading: false, error: errorMessage });
            return { success: false, error: errorMessage };
          }
          
          // Create new user
          const newUser = {
            _id: `user_${Date.now()}`,
            name: userData.name,
            email: userData.email,
            studentId: userData.studentId,
            avatar: null,
            bio: '',
            createdAt: new Date().toISOString(),
          };
          
          mockUsers.push(newUser);
          mockPasswords[userData.email] = userData.password;
          
          const token = `mock_token_${newUser._id}_${Date.now()}`;
          localStorage.setItem('token', token);
          set({
            user: newUser,
            token,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
          return { success: true };
        }
        
        try {
          const response = await authAPI.register(userData);
          const { user, token } = response.data;
          localStorage.setItem('token', token);
          set({
            user,
            token,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
          return { success: true };
        } catch (error) {
          const errorMessage = error.response?.data?.message || 'Registration failed';
          set({ isLoading: false, error: errorMessage });
          return { success: false, error: errorMessage };
        }
      },

      logout: async () => {
        try {
          await authAPI.logout();
        } catch (error) {
          console.error('Logout error:', error);
        } finally {
          localStorage.removeItem('token');
          set({
            user: null,
            token: null,
            isAuthenticated: false,
            error: null,
          });
        }
      },

      setUser: (user) => set({ user, isAuthenticated: !!user }),

      checkAuth: async () => {
        const token = localStorage.getItem('token');
        if (!token) {
          set({ isAuthenticated: false, user: null });
          return;
        }

        // If it's a mock token, restore user from storage
        if (token.startsWith('mock_token_')) {
          const storedUser = get().user;
          if (storedUser) {
            set({
              user: storedUser,
              token,
              isAuthenticated: true,
              isLoading: false,
            });
            return;
          }
        }

        set({ isLoading: true });
        try {
          const response = await authAPI.getCurrentUser();
          set({
            user: response.data,
            token,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          // If API fails and we have a mock token, try to restore from persisted state
          if (token.startsWith('mock_token_')) {
            const storedUser = get().user;
            if (storedUser) {
              set({
                user: storedUser,
                token,
                isAuthenticated: true,
                isLoading: false,
              });
              return;
            }
          }
          
          localStorage.removeItem('token');
          set({
            user: null,
            token: null,
            isAuthenticated: false,
            isLoading: false,
          });
        }
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ user: state.user, token: state.token }),
    }
  )
);

export default useAuthStore;


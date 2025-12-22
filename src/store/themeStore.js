import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

// Helper function to apply theme to document
const applyTheme = (theme) => {
  if (typeof window !== 'undefined') {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.add('light');
    }
  }
};

const useThemeStore = create(
  persist(
    (set, get) => ({
      theme: 'light',
      
      toggleTheme: () => {
        set((state) => {
          const newTheme = state.theme === 'light' ? 'dark' : 'light';
          // Apply theme immediately
          applyTheme(newTheme);
          return { theme: newTheme };
        });
      },
      
      setTheme: (theme) => {
        applyTheme(theme);
        set({ theme });
      },
    }),
    {
      name: 'theme-storage',
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => {
        return (state, error) => {
          if (error) {
            applyTheme('light');
            return;
          }
          if (state?.theme) {
            applyTheme(state.theme);
          } else {
            applyTheme('light');
          }
        };
      },
    }
  )
);

export default useThemeStore;

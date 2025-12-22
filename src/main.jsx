import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import useThemeStore from './store/themeStore'

// Initialize theme before rendering
const initializeTheme = () => {
  const root = document.documentElement;
  root.classList.remove('light', 'dark');
  
  const stored = localStorage.getItem('theme-storage');
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      if (parsed.state?.theme === 'dark') {
        root.classList.add('dark');
      } else {
        root.classList.add('light');
      }
    } catch (e) {
      root.classList.add('light');
    }
  } else {
    root.classList.add('light');
  }
};

// Apply theme immediately
initializeTheme();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)


import { create } from 'zustand';
import { notificationsAPI } from '../utils/api';
import { io } from 'socket.io-client';
import { mockNotifications, USE_MOCK_DATA } from '../utils/mockData';

const useNotificationsStore = create((set, get) => ({
  notifications: [],
  unreadCount: 0,
  isLoading: false,
  error: null,
  socket: null,

  initializeSocket: (token) => {
    // Don't initialize socket if using mock data
    if (USE_MOCK_DATA) {
      return;
    }
    
    if (get().socket) return;

    try {
      const socket = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000', {
        auth: { token },
      });

      socket.on('notification', (notification) => {
        set((state) => ({
          notifications: [notification, ...state.notifications],
          unreadCount: state.unreadCount + 1,
        }));
      });

      socket.on('connect', () => {
        console.log('Socket connected');
      });

      socket.on('disconnect', () => {
        console.log('Socket disconnected');
      });

      socket.on('connect_error', (error) => {
        // Silently handle connection errors
        console.warn('Socket connection error (this is normal if backend is not running):', error.message);
      });

      set({ socket });
    } catch (error) {
      // Silently handle socket initialization errors
      console.warn('Socket initialization failed (this is normal if backend is not running)');
    }
  },

  disconnectSocket: () => {
    const socket = get().socket;
    if (socket) {
      socket.disconnect();
      set({ socket: null });
    }
  },

  fetchNotifications: async () => {
    set({ isLoading: true, error: null });
    
    // Use mock data if enabled
    if (USE_MOCK_DATA) {
      await new Promise(resolve => setTimeout(resolve, 300));
      const unreadCount = mockNotifications.filter((n) => !n.read).length;
      set({
        notifications: mockNotifications,
        unreadCount,
        isLoading: false,
      });
      return;
    }
    
    try {
      const response = await notificationsAPI.getNotifications();
      const notifications = response.data.notifications || response.data;
      const unreadCount = notifications.filter((n) => !n.read).length;
      set({
        notifications,
        unreadCount,
        isLoading: false,
      });
    } catch (error) {
      // Fallback to mock data
      const unreadCount = mockNotifications.filter((n) => !n.read).length;
      set({
        notifications: mockNotifications,
        unreadCount,
        isLoading: false,
      });
    }
  },

  markAsRead: async (notificationId) => {
    try {
      await notificationsAPI.markAsRead(notificationId);
      set((state) => ({
        notifications: state.notifications.map((n) =>
          n._id === notificationId ? { ...n, read: true } : n
        ),
        unreadCount: Math.max(0, state.unreadCount - 1),
      }));
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to mark as read',
      };
    }
  },

  markAllAsRead: async () => {
    // Use mock data if enabled
    if (USE_MOCK_DATA) {
      set((state) => ({
        notifications: state.notifications.map((n) => ({ ...n, read: true })),
        unreadCount: 0,
      }));
      return { success: true };
    }
    
    try {
      await notificationsAPI.markAllAsRead();
      set((state) => ({
        notifications: state.notifications.map((n) => ({ ...n, read: true })),
        unreadCount: 0,
      }));
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to mark all as read',
      };
    }
  },

  deleteNotification: async (notificationId) => {
    const notification = get().notifications.find((n) => n._id === notificationId);
    const wasUnread = notification && !notification.read;

    // Use mock data if enabled
    if (USE_MOCK_DATA) {
      set((state) => ({
        notifications: state.notifications.filter((n) => n._id !== notificationId),
        unreadCount: wasUnread ? Math.max(0, state.unreadCount - 1) : state.unreadCount,
      }));
      return { success: true };
    }

    try {
      await notificationsAPI.deleteNotification(notificationId);
      set((state) => ({
        notifications: state.notifications.filter((n) => n._id !== notificationId),
        unreadCount: wasUnread ? Math.max(0, state.unreadCount - 1) : state.unreadCount,
      }));
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to delete notification',
      };
    }
  },

  clearError: () => set({ error: null }),
}));

export default useNotificationsStore;


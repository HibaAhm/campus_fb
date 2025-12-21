import { create } from 'zustand';
import { groupsAPI } from '../utils/api';
import { mockGroups, USE_MOCK_DATA, getGroupById, getPostsByGroupId } from '../utils/mockData';

const useGroupsStore = create((set, get) => ({
  groups: [],
  currentGroup: null,
  isLoading: false,
  error: null,

  fetchGroups: async (params = {}) => {
    set({ isLoading: true, error: null });
    
    // Use mock data if enabled
    if (USE_MOCK_DATA) {
      await new Promise(resolve => setTimeout(resolve, 500)); // Simulate delay
      set({
        groups: mockGroups,
        isLoading: false,
      });
      return;
    }
    
    try {
      const response = await groupsAPI.getGroups(params);
      set({
        groups: response.data.groups || response.data,
        isLoading: false,
      });
    } catch (error) {
      // Fallback to mock data if API fails
      set({
        groups: mockGroups,
        isLoading: false,
      });
    }
  },

  fetchGroup: async (groupId) => {
    set({ isLoading: true, error: null });
    
    // Use mock data if enabled
    if (USE_MOCK_DATA) {
      await new Promise(resolve => setTimeout(resolve, 300));
      const group = getGroupById(groupId);
      if (group) {
        set({ currentGroup: group, isLoading: false });
      } else {
        set({ error: 'Group not found', isLoading: false });
      }
      return;
    }
    
    try {
      const response = await groupsAPI.getGroup(groupId);
      set({ currentGroup: response.data, isLoading: false });
    } catch (error) {
      // Fallback to mock data
      const group = getGroupById(groupId);
      if (group) {
        set({ currentGroup: group, isLoading: false });
      } else {
        set({
          error: error.response?.data?.message || 'Failed to load group',
          isLoading: false,
        });
      }
    }
  },

  createGroup: async (groupData) => {
    // Use mock data if enabled
    if (USE_MOCK_DATA) {
      const newGroup = {
        _id: `group_${Date.now()}`,
        name: groupData.name,
        description: groupData.description,
        isPrivate: groupData.isPrivate || false,
        isMember: true,
        membersCount: 1,
        createdAt: new Date().toISOString(),
      };
      set((state) => ({
        groups: [newGroup, ...state.groups],
      }));
      return { success: true, group: newGroup };
    }
    
    try {
      const response = await groupsAPI.createGroup(groupData);
      const newGroup = response.data;
      set((state) => ({
        groups: [newGroup, ...state.groups],
      }));
      return { success: true, group: newGroup };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to create group',
      };
    }
  },

  joinGroup: async (groupId) => {
    // Use mock data if enabled
    if (USE_MOCK_DATA) {
      set((state) => ({
        groups: state.groups.map((g) =>
          g._id === groupId
            ? { ...g, isMember: true, membersCount: (g.membersCount || 0) + 1 }
            : g
        ),
        currentGroup:
          state.currentGroup?._id === groupId
            ? {
                ...state.currentGroup,
                isMember: true,
                membersCount: (state.currentGroup.membersCount || 0) + 1,
              }
            : state.currentGroup,
      }));
      return { success: true };
    }
    
    try {
      await groupsAPI.joinGroup(groupId);
      set((state) => ({
        groups: state.groups.map((g) =>
          g._id === groupId
            ? { ...g, isMember: true, membersCount: (g.membersCount || 0) + 1 }
            : g
        ),
        currentGroup:
          state.currentGroup?._id === groupId
            ? {
                ...state.currentGroup,
                isMember: true,
                membersCount: (state.currentGroup.membersCount || 0) + 1,
              }
            : state.currentGroup,
      }));
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to join group',
      };
    }
  },

  leaveGroup: async (groupId) => {
    // Use mock data if enabled
    if (USE_MOCK_DATA) {
      set((state) => ({
        groups: state.groups.map((g) =>
          g._id === groupId
            ? { ...g, isMember: false, membersCount: Math.max(0, (g.membersCount || 1) - 1) }
            : g
        ),
        currentGroup:
          state.currentGroup?._id === groupId
            ? {
                ...state.currentGroup,
                isMember: false,
                membersCount: Math.max(0, (state.currentGroup.membersCount || 1) - 1),
              }
            : state.currentGroup,
      }));
      return { success: true };
    }
    
    try {
      await groupsAPI.leaveGroup(groupId);
      set((state) => ({
        groups: state.groups.map((g) =>
          g._id === groupId
            ? { ...g, isMember: false, membersCount: Math.max(0, (g.membersCount || 1) - 1) }
            : g
        ),
        currentGroup:
          state.currentGroup?._id === groupId
            ? {
                ...state.currentGroup,
                isMember: false,
                membersCount: Math.max(0, (state.currentGroup.membersCount || 1) - 1),
              }
            : state.currentGroup,
      }));
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to leave group',
      };
    }
  },

  clearError: () => set({ error: null }),
}));

export default useGroupsStore;


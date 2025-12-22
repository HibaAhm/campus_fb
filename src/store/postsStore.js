import { create } from 'zustand';
import { postsAPI } from '../utils/api';
import { mockPosts, USE_MOCK_DATA } from '../utils/mockData';

const usePostsStore = create((set, get) => ({
  posts: [],
  currentPost: null,
  isLoading: false,
  error: null,
  hasMore: true,
  page: 1,

  fetchFeed: async (params = {}) => {
    set({ isLoading: true, error: null });
    
    // Use mock data if enabled
    if (USE_MOCK_DATA) {
      await new Promise(resolve => setTimeout(resolve, 500)); // Simulate delay
      set((state) => ({
        posts: params.page === 1 ? mockPosts : [...state.posts, ...mockPosts],
        hasMore: false,
        page: params.page || 1,
        isLoading: false,
      }));
      return;
    }
    
    try {
      const response = await postsAPI.getFeed(params);
      const newPosts = response.data.posts || response.data;
      set((state) => ({
        posts: params.page === 1 ? newPosts : [...state.posts, ...newPosts],
        hasMore: newPosts.length > 0,
        page: params.page || 1,
        isLoading: false,
      }));
    } catch (error) {
      // Fallback to mock data if API fails
      set((state) => ({
        posts: params.page === 1 ? mockPosts : [...state.posts, ...mockPosts],
        hasMore: false,
        page: params.page || 1,
        isLoading: false,
      }));
    }
  },

  fetchPost: async (postId) => {
    set({ isLoading: true, error: null });
    
    // Use mock data if enabled
    if (USE_MOCK_DATA) {
      await new Promise(resolve => setTimeout(resolve, 300));
      const post = mockPosts.find(p => p._id === postId);
      if (post) {
        set({ currentPost: post, isLoading: false });
      } else {
        set({ error: 'Post not found', isLoading: false });
      }
      return;
    }
    
    try {
      const response = await postsAPI.getPost(postId);
      set({ currentPost: response.data, isLoading: false });
    } catch (error) {
      // Fallback to mock data
      const post = mockPosts.find(p => p._id === postId);
      if (post) {
        set({ currentPost: post, isLoading: false });
      } else {
        set({
          error: error.response?.data?.message || 'Failed to load post',
          isLoading: false,
        });
      }
    }
  },

  createPost: async (postData) => {
    // Use mock data if enabled
    if (USE_MOCK_DATA) {
      // Get current user from auth store
      const authStore = await import('../store/authStore');
      const user = authStore.default.getState().user;
      
      const newPost = {
        _id: `post_${Date.now()}`,
        content: postData.content,
        author: user,
        media: postData.media || [],
        likesCount: 0,
        isLiked: false,
        comments: [],
        createdAt: new Date().toISOString(),
      };
      set((state) => ({
        posts: [newPost, ...state.posts],
      }));
      return { success: true, post: newPost };
    }
    
    try {
      const response = await postsAPI.createPost(postData);
      const newPost = response.data;
      set((state) => ({
        posts: [newPost, ...state.posts],
      }));
      return { success: true, post: newPost };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to create post',
      };
    }
  },

  updatePost: async (postId, data) => {
    // Use mock data if enabled
    if (USE_MOCK_DATA) {
      const post = get().posts.find((p) => p._id === postId) || get().currentPost;
      if (!post) return { success: false, error: 'Post not found' };
      
      const updatedPost = { ...post, ...data };
      set((state) => ({
        posts: state.posts.map((p) => (p._id === postId ? updatedPost : p)),
        currentPost: state.currentPost?._id === postId ? updatedPost : state.currentPost,
      }));
      return { success: true, post: updatedPost };
    }
    
    try {
      const response = await postsAPI.updatePost(postId, data);
      const updatedPost = response.data;
      set((state) => ({
        posts: state.posts.map((p) => (p._id === postId ? updatedPost : p)),
        currentPost: state.currentPost?._id === postId ? updatedPost : state.currentPost,
      }));
      return { success: true, post: updatedPost };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to update post',
      };
    }
  },

  deletePost: async (postId) => {
    // Use mock data if enabled
    if (USE_MOCK_DATA) {
      set((state) => ({
        posts: state.posts.filter((p) => p._id !== postId),
        currentPost: state.currentPost?._id === postId ? null : state.currentPost,
      }));
      return { success: true };
    }
    
    try {
      await postsAPI.deletePost(postId);
      set((state) => ({
        posts: state.posts.filter((p) => p._id !== postId),
        currentPost: state.currentPost?._id === postId ? null : state.currentPost,
      }));
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to delete post',
      };
    }
  },

  toggleLike: async (postId) => {
    const post = get().posts.find((p) => p._id === postId) || get().currentPost;
    if (!post) return { success: false };

    const isLiked = post.isLiked;
    const optimisticUpdate = {
      isLiked: !isLiked,
      likesCount: isLiked ? post.likesCount - 1 : post.likesCount + 1,
    };

    // Optimistic update
    set((state) => ({
      posts: state.posts.map((p) =>
        p._id === postId ? { ...p, ...optimisticUpdate } : p
      ),
      currentPost:
        state.currentPost?._id === postId
          ? { ...state.currentPost, ...optimisticUpdate }
          : state.currentPost,
    }));

    // Use mock data if enabled - no API call needed
    if (USE_MOCK_DATA) {
      return { success: true };
    }

    try {
      if (isLiked) {
        await postsAPI.unlikePost(postId);
      } else {
        await postsAPI.likePost(postId);
      }
      return { success: true };
    } catch (error) {
      // Revert on error
      set((state) => ({
        posts: state.posts.map((p) =>
          p._id === postId ? { ...p, isLiked, likesCount: post.likesCount } : p
        ),
        currentPost:
          state.currentPost?._id === postId
            ? { ...state.currentPost, isLiked, likesCount: post.likesCount }
            : state.currentPost,
      }));
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to toggle like',
      };
    }
  },

  addComment: async (postId, content) => {
    // Use mock data if enabled
    if (USE_MOCK_DATA) {
      const authStore = await import('../store/authStore');
      const user = authStore.default.getState().user;
      
      const newComment = {
        _id: `comment_${Date.now()}`,
        content,
        author: user,
        createdAt: new Date().toISOString(),
      };
      
      set((state) => ({
        posts: state.posts.map((p) =>
          p._id === postId
            ? { ...p, comments: [...(p.comments || []), newComment] }
            : p
        ),
        currentPost:
          state.currentPost?._id === postId
            ? {
                ...state.currentPost,
                comments: [...(state.currentPost.comments || []), newComment],
              }
            : state.currentPost,
      }));
      return { success: true, comment: newComment };
    }
    
    try {
      const response = await postsAPI.addComment(postId, content);
      const newComment = response.data;
      set((state) => ({
        posts: state.posts.map((p) =>
          p._id === postId
            ? { ...p, comments: [...(p.comments || []), newComment] }
            : p
        ),
        currentPost:
          state.currentPost?._id === postId
            ? {
                ...state.currentPost,
                comments: [...(state.currentPost.comments || []), newComment],
              }
            : state.currentPost,
      }));
      return { success: true, comment: newComment };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to add comment',
      };
    }
  },

  deleteComment: async (postId, commentId) => {
    // Use mock data if enabled
    if (USE_MOCK_DATA) {
      set((state) => ({
        posts: state.posts.map((p) =>
          p._id === postId
            ? { ...p, comments: p.comments?.filter((c) => c._id !== commentId) }
            : p
        ),
        currentPost:
          state.currentPost?._id === postId
            ? {
                ...state.currentPost,
                comments: state.currentPost.comments?.filter(
                  (c) => c._id !== commentId
                ),
              }
            : state.currentPost,
      }));
      return { success: true };
    }
    
    try {
      await postsAPI.deleteComment(postId, commentId);
      set((state) => ({
        posts: state.posts.map((p) =>
          p._id === postId
            ? { ...p, comments: p.comments?.filter((c) => c._id !== commentId) }
            : p
        ),
        currentPost:
          state.currentPost?._id === postId
            ? {
                ...state.currentPost,
                comments: state.currentPost.comments?.filter(
                  (c) => c._id !== commentId
                ),
              }
            : state.currentPost,
      }));
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to delete comment',
      };
    }
  },

  clearError: () => set({ error: null }),
}));

export default usePostsStore;


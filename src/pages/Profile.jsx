import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { IoCreateOutline, IoCheckmark } from 'react-icons/io5';
import { format } from 'date-fns';
import useAuthStore from '../store/authStore';
import usePostsStore from '../store/postsStore';
import { userAPI } from '../utils/api';
import { mockUsers, getPostsByUserId, getLikedPosts, USE_MOCK_DATA } from '../utils/mockData';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import Modal from '../components/Modal';
import PostCard from '../components/Post/PostCard';
import LoadingSpinner from '../components/Loading';

const Profile = () => {
  const { id } = useParams();
  const { user: currentUser } = useAuthStore();
  const { posts, fetchFeed } = usePostsStore();
  const [profileUser, setProfileUser] = useState(null);
  const [userPosts, setUserPosts] = useState([]);
  const [activeTab, setActiveTab] = useState('posts'); // 'posts', 'liked', 'comments'
  const [isLoading, setIsLoading] = useState(true);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editForm, setEditForm] = useState({
    name: '',
    bio: '',
    avatar: null,
  });

  const isOwnProfile = currentUser?._id === id;

  useEffect(() => {
    loadProfile();
  }, [id]);

  useEffect(() => {
    if (profileUser) {
      loadUserPosts();
    }
  }, [profileUser, activeTab]);

  const loadProfile = async () => {
    try {
      setIsLoading(true);
      
      // Use mock data if enabled
      if (USE_MOCK_DATA) {
        await new Promise(resolve => setTimeout(resolve, 300));
        const user = mockUsers.find(u => u._id === id) || currentUser;
        if (user) {
          setProfileUser(user);
          setEditForm({
            name: user.name,
            bio: user.bio || '',
            avatar: null,
          });
        }
        setIsLoading(false);
        return;
      }
      
      const response = await userAPI.getProfile(id);
      setProfileUser(response.data);
      setEditForm({
        name: response.data.name,
        bio: response.data.bio || '',
        avatar: null,
      });
    } catch (error) {
      // Fallback to mock data
      if (USE_MOCK_DATA) {
        const user = mockUsers.find(u => u._id === id) || currentUser;
        if (user) {
          setProfileUser(user);
          setEditForm({
            name: user.name,
            bio: user.bio || '',
            avatar: null,
          });
        }
      } else {
        console.error('Failed to load profile:', error);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const loadUserPosts = async () => {
    try {
      // Use mock data if enabled
      if (USE_MOCK_DATA) {
        await new Promise(resolve => setTimeout(resolve, 200));
        if (activeTab === 'posts') {
          const userPosts = getPostsByUserId(id);
          setUserPosts(userPosts);
        } else if (activeTab === 'liked') {
          const likedPosts = getLikedPosts(id);
          setUserPosts(likedPosts);
        } else if (activeTab === 'comments') {
          // Get posts that user has commented on
          const commentedPosts = mockPosts.filter(post => 
            post.comments?.some(comment => comment.author._id === id)
          );
          setUserPosts(commentedPosts);
        }
        return;
      }
      
      // In a real app, you'd have a specific endpoint for user posts
      await fetchFeed({ userId: id });
      const filtered = posts.filter((p) => p.author?._id === id);
      setUserPosts(filtered);
    } catch (error) {
      // Fallback to mock data
      if (USE_MOCK_DATA) {
        if (activeTab === 'posts') {
          setUserPosts(getPostsByUserId(id));
        } else if (activeTab === 'liked') {
          setUserPosts(getLikedPosts(id));
        }
      } else {
        console.error('Failed to load posts:', error);
      }
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('name', editForm.name);
      formData.append('bio', editForm.bio);
      if (editForm.avatar) {
        formData.append('avatar', editForm.avatar);
      }

      const response = await userAPI.updateProfile(id, formData);
      setProfileUser(response.data);
      setShowEditModal(false);
      if (isOwnProfile) {
        useAuthStore.getState().setUser(response.data);
      }
    } catch (error) {
      console.error('Failed to update profile:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!profileUser) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-6">
        <Card>
          <p className="text-center text-gray-500">User not found</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Profile Header */}
      <Card className="mb-6">
        <div className="flex flex-col md:flex-row items-center md:items-start">
          <div className="relative mb-4 md:mb-0 md:mr-6">
            <img
              src={profileUser.avatar || '/default-avatar.png'}
              alt={profileUser.name}
              className="w-32 h-32 rounded-full object-cover border-4 border-primary-200 dark:border-primary-800"
            />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              {profileUser.name}
            </h1>
            {profileUser.bio && (
              <p className="text-gray-600 dark:text-gray-300 mb-4">{profileUser.bio}</p>
            )}
            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
              <span>Student ID: {profileUser.studentId}</span>
              <span>Joined {format(new Date(profileUser.createdAt), 'MMMM yyyy')}</span>
            </div>
            {isOwnProfile && (
              <Button onClick={() => setShowEditModal(true)}>
                <IoCreateOutline className="w-4 h-4 mr-2 inline" />
                Edit Profile
              </Button>
            )}
          </div>
        </div>
      </Card>

      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700 mb-6">
        <nav className="flex space-x-8">
          {['posts', 'liked', 'comments'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-4 px-1 border-b-2 font-medium text-sm capitalize transition-colors ${
                activeTab === tab
                  ? 'border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      {/* Content */}
      <div>
        {activeTab === 'posts' && (
          <div>
            {userPosts.length === 0 ? (
              <Card>
                <p className="text-center text-gray-500 dark:text-gray-400 py-8">No posts yet</p>
              </Card>
            ) : (
              userPosts.map((post) => <PostCard key={post._id} post={post} />)
            )}
          </div>
        )}
        {activeTab === 'liked' && (
          <div>
            {userPosts.length === 0 ? (
              <Card>
                <p className="text-center text-gray-500 dark:text-gray-400 py-8">No liked posts yet</p>
              </Card>
            ) : (
              userPosts.map((post) => <PostCard key={post._id} post={post} />)
            )}
          </div>
        )}
        {activeTab === 'comments' && (
          <div>
            {userPosts.length === 0 ? (
              <Card>
                <p className="text-center text-gray-500 dark:text-gray-400 py-8">No comments yet</p>
              </Card>
            ) : (
              userPosts.map((post) => <PostCard key={post._id} post={post} />)
            )}
          </div>
        )}
      </div>

      {/* Edit Profile Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        title="Edit Profile"
      >
        <form onSubmit={handleEditSubmit} className="space-y-4">
          <Input
            label="Name"
            name="name"
            value={editForm.name}
            onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
            required
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Bio
            </label>
            <textarea
              value={editForm.bio}
              onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
              className="input-field"
              rows="4"
              placeholder="Tell us about yourself..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Profile Picture
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setEditForm({ ...editForm, avatar: e.target.files[0] })
              }
              className="input-field"
            />
          </div>
          <div className="flex justify-end space-x-2">
            <Button
              variant="secondary"
              onClick={() => setShowEditModal(false)}
            >
              Cancel
            </Button>
            <Button type="submit">
              <IoCheckmark className="w-4 h-4 mr-2 inline" />
              Save Changes
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Profile;


import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { IoPeopleOutline, IoPersonAddOutline, IoPersonRemoveOutline } from 'react-icons/io5';
import useGroupsStore from '../store/groupsStore';
import usePostsStore from '../store/postsStore';
import { getPostsByGroupId, USE_MOCK_DATA } from '../utils/mockData';
import Card from '../components/Card';
import Button from '../components/Button';
import PostCard from '../components/Post/PostCard';
import CreatePost from '../components/Post/CreatePost';
import LoadingSpinner from '../components/Loading';

const GroupDetail = () => {
  const { id } = useParams();
  const { currentGroup, isLoading, fetchGroup, joinGroup, leaveGroup } = useGroupsStore();
  const { posts, fetchFeed } = usePostsStore();
  const [groupPosts, setGroupPosts] = useState([]);

  useEffect(() => {
    fetchGroup(id);
  }, [id]);

  useEffect(() => {
    if (currentGroup) {
      loadGroupPosts();
    }
  }, [currentGroup]);

  const loadGroupPosts = async () => {
    try {
      // Use mock data if enabled
      if (USE_MOCK_DATA) {
        await new Promise(resolve => setTimeout(resolve, 200));
        const groupPosts = getPostsByGroupId(id);
        setGroupPosts(groupPosts);
        return;
      }
      
      await fetchFeed({ groupId: id });
      const filtered = posts.filter((p) => p.group?._id === id);
      setGroupPosts(filtered);
    } catch (error) {
      // Fallback to mock data
      if (USE_MOCK_DATA) {
        setGroupPosts(getPostsByGroupId(id));
      } else {
        console.error('Failed to load group posts:', error);
      }
    }
  };

  const handleJoin = async () => {
    const result = await joinGroup(id);
    if (result.success) {
      fetchGroup(id);
    }
  };

  const handleLeave = async () => {
    const result = await leaveGroup(id);
    if (result.success) {
      fetchGroup(id);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!currentGroup) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-6">
        <Card>
          <p className="text-center text-gray-500">Group not found</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Group Header */}
      <Card className="mb-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              {currentGroup.name}
            </h1>
            {currentGroup.isPrivate && (
              <span className="inline-block px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded mb-2">
                Private
              </span>
            )}
            <p className="text-gray-600 dark:text-gray-300 mb-4">{currentGroup.description}</p>
            <div className="flex items-center text-gray-500 dark:text-gray-400">
              <IoPeopleOutline className="w-5 h-5 mr-2" />
              <span>{currentGroup.membersCount || 0} members</span>
            </div>
          </div>
          <div>
            {currentGroup.isMember ? (
              <Button variant="danger" onClick={handleLeave}>
                <IoPersonRemoveOutline className="w-5 h-5 mr-2 inline" />
                Leave Group
              </Button>
            ) : (
              <Button onClick={handleJoin}>
                <IoPersonAddOutline className="w-5 h-5 mr-2 inline" />
                Join Group
              </Button>
            )}
          </div>
        </div>
      </Card>

      {/* Create Post (only if member) */}
      {currentGroup.isMember && (
        <CreatePost onPostCreated={loadGroupPosts} />
      )}

      {/* Group Posts */}
      <div className="mt-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">Posts</h2>
        {groupPosts.length === 0 ? (
          <Card>
            <p className="text-center text-gray-500 dark:text-gray-400 py-8">No posts in this group yet</p>
          </Card>
        ) : (
          groupPosts.map((post) => <PostCard key={post._id} post={post} />)
        )}
      </div>
    </div>
  );
};

export default GroupDetail;


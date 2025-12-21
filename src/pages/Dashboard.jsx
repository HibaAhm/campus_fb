import React, { useEffect, useState } from 'react';
import CreatePost from '../components/Post/CreatePost';
import PostCard from '../components/Post/PostCard';
import { PostSkeleton } from '../components/Loading';
import Sidebar from '../components/Layout/Sidebar';
import TrendsSidebar from '../components/Layout/TrendsSidebar';
import usePostsStore from '../store/postsStore';
import Button from '../components/Button';

const Dashboard = () => {
  const { posts, isLoading, fetchFeed, hasMore, page } = usePostsStore();
  const [filter, setFilter] = useState('recent'); // 'recent' or 'trending'

  useEffect(() => {
    fetchFeed({ filter, page: 1 });
  }, [filter]);

  const loadMore = () => {
    if (hasMore && !isLoading) {
      fetchFeed({ filter, page: page + 1 });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Sidebar */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-20">
            <Sidebar />
          </div>
        </aside>

        {/* Main Feed */}
        <main className="lg:col-span-6">
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Feed</h1>
              <div className="flex space-x-2 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
                <button
                  onClick={() => setFilter('recent')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    filter === 'recent'
                      ? 'bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                  }`}
                >
                  Recent
                </button>
                <button
                  onClick={() => setFilter('trending')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    filter === 'trending'
                      ? 'bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                  }`}
                >
                  Trending
                </button>
              </div>
            </div>
          </div>

          <CreatePost onPostCreated={() => fetchFeed({ filter, page: 1 })} />

          <div className="mt-6">
            {isLoading && posts.length === 0 ? (
              <>
                <PostSkeleton />
                <PostSkeleton />
                <PostSkeleton />
              </>
            ) : posts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500">No posts yet. Be the first to post!</p>
              </div>
            ) : (
              <>
                {posts.map((post) => (
                  <PostCard key={post._id} post={post} />
                ))}
                {hasMore && (
                  <div className="text-center mt-6">
                    <Button
                      variant="outline"
                      onClick={loadMore}
                      disabled={isLoading}
                    >
                      {isLoading ? 'Loading...' : 'Load More'}
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </main>

        {/* Right Sidebar - Trends */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-20">
            <TrendsSidebar />
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Dashboard;

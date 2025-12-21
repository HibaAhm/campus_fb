import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { IoPersonAddOutline, IoCheckmarkCircle } from 'react-icons/io5';
import useAuthStore from '../../store/authStore';
import { mockUsers } from '../../utils/mockData';
import Card from '../Card';
import Button from '../Button';

const Sidebar = () => {
  const { user } = useAuthStore();
  const [followersCount] = useState(12); // Mock data
  const [followingCount] = useState(8); // Mock data
  const [suggestions, setSuggestions] = useState([
    {
      _id: '4',
      name: 'Sarah Johnson',
      email: 'sarah.johnson@university.edu',
      avatar: null,
      isFollowing: false,
    },
    {
      _id: '5',
      name: 'Mike Chen',
      email: 'mike.chen@university.edu',
      avatar: null,
      isFollowing: true,
    },
    {
      _id: '6',
      name: 'Emily Davis',
      email: 'emily.davis@university.edu',
      avatar: null,
      isFollowing: false,
    },
  ]);

  const handleFollow = (userId) => {
    // Toggle follow state
    setSuggestions(prev => prev.map(person => 
      person._id === userId 
        ? { ...person, isFollowing: !person.isFollowing }
        : person
    ));
  };

  return (
    <div className="space-y-4">
      {/* User Profile Card */}
      <Card className="p-0 overflow-hidden">
        <div className="profile-header relative">
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2">
            <div className="relative">
              <img
                src={user?.avatar || '/default-avatar.png'}
                alt={user?.name}
                className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg"
              />
              <div className="absolute bottom-0 right-0 w-6 h-6 bg-green-500 rounded-full border-2 border-white"></div>
            </div>
          </div>
        </div>
        <div className="pt-12 pb-4 px-4 text-center">
          <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100">{user?.name}</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{user?.email}</p>
          
          <div className="flex items-center justify-center space-x-4 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <div className="text-center">
              <p className="font-semibold text-gray-900 dark:text-gray-100">{followersCount}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Followers</p>
            </div>
            <div className="w-px h-8 bg-gray-200 dark:bg-gray-700"></div>
            <div className="text-center">
              <p className="font-semibold text-gray-900 dark:text-gray-100">{followingCount}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Following</p>
            </div>
          </div>
          
          <Link to={`/profile/${user?._id}`}>
            <Button className="w-full mt-4">
              My Profile
            </Button>
          </Link>
        </div>
      </Card>

      {/* People You May Know */}
      <Card>
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">People you may know</h3>
        <div className="space-y-3">
          {suggestions.map((person) => (
            <div key={person._id} className="flex items-center justify-between">
              <div className="flex items-center space-x-3 flex-1 min-w-0">
                <img
                  src={person.avatar || '/default-avatar.png'}
                  alt={person.name}
                  className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm text-gray-900 dark:text-gray-100 truncate">{person.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{person.email}</p>
                </div>
              </div>
              <button
                onClick={() => handleFollow(person._id)}
                className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex-shrink-0 ${
                  person.isFollowing
                    ? 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    : 'bg-blue-600 dark:bg-blue-500 text-white hover:bg-blue-700 dark:hover:bg-blue-600'
                }`}
              >
                {person.isFollowing ? (
                  <>
                    <IoCheckmarkCircle className="w-4 h-4" />
                    <span>Following</span>
                  </>
                ) : (
                  <>
                    <IoPersonAddOutline className="w-4 h-4" />
                    <span>Follow</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
        <button className="text-blue-600 dark:text-blue-400 text-sm font-medium mt-4 hover:text-blue-700 dark:hover:text-blue-300">
          Show more
        </button>
      </Card>
    </div>
  );
};

export default Sidebar;


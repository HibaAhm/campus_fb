// Mock data for development/testing without backend

export const mockUsers = [
  {
    _id: '1',
    name: 'John Doe',
    email: 'john.doe@university.edu',
    studentId: '12345678',
    avatar: null,
    bio: 'Computer Science student. Love coding and building things!',
    createdAt: new Date().toISOString(),
  },
  {
    _id: '2',
    name: 'Jane Smith',
    email: 'jane.smith@university.edu',
    studentId: '87654321',
    avatar: null,
    bio: 'Business major. Always ready for new adventures!',
    createdAt: new Date().toISOString(),
  },
  {
    _id: '3',
    name: 'Alex Johnson',
    email: 'alex.johnson@university.edu',
    studentId: '11223344',
    avatar: null,
    bio: 'Engineering student passionate about innovation.',
    createdAt: new Date().toISOString(),
  },
];

export const mockPasswords = {
  'john.doe@university.edu': 'password123',
  'jane.smith@university.edu': 'password123',
  'alex.johnson@university.edu': 'password123',
};

// Mock posts data
export const mockPosts = [
  {
    _id: 'post1',
    content: 'Just finished my final project! So excited to present it tomorrow. 🎉',
    author: mockUsers[0],
    media: [],
    likesCount: 15,
    isLiked: false,
    comments: [
      {
        _id: 'comment1',
        content: 'Congratulations! Good luck with your presentation!',
        author: mockUsers[1],
        createdAt: new Date(Date.now() - 3600000).toISOString(),
      },
      {
        _id: 'comment2',
        content: 'Amazing work! Can\'t wait to see it.',
        author: mockUsers[2],
        createdAt: new Date(Date.now() - 3000000).toISOString(),
      },
    ],
    createdAt: new Date(Date.now() - 7200000).toISOString(),
  },
  {
    _id: 'post2',
    content: 'Beautiful sunset on campus today! 📸',
    author: mockUsers[1],
    media: [],
    likesCount: 8,
    isLiked: true,
    comments: [
      {
        _id: 'comment3',
        content: 'Stunning! Where was this taken?',
        author: mockUsers[0],
        createdAt: new Date(Date.now() - 2400000).toISOString(),
      },
    ],
    createdAt: new Date(Date.now() - 10800000).toISOString(),
  },
  {
    _id: 'post3',
    content: 'Study group meeting tomorrow at 3 PM in the library. Everyone welcome!',
    author: mockUsers[2],
    media: [],
    likesCount: 5,
    isLiked: false,
    comments: [
      {
        _id: 'comment4',
        content: 'I\'ll be there!',
        author: mockUsers[0],
        createdAt: new Date(Date.now() - 1800000).toISOString(),
      },
    ],
    createdAt: new Date(Date.now() - 14400000).toISOString(),
  },
  {
    _id: 'post4',
    content: 'New coding workshop this weekend! Learn React and build amazing projects. Sign up now!',
    author: mockUsers[0],
    media: [],
    likesCount: 23,
    isLiked: true,
    comments: [
      {
        _id: 'comment5',
        content: 'Count me in!',
        author: mockUsers[1],
        createdAt: new Date(Date.now() - 1200000).toISOString(),
      },
      {
        _id: 'comment6',
        content: 'Sounds great!',
        author: mockUsers[2],
        createdAt: new Date(Date.now() - 900000).toISOString(),
      },
    ],
    createdAt: new Date(Date.now() - 18000000).toISOString(),
  },
  {
    _id: 'post5',
    content: 'Campus food festival happening next week! Don\'t miss out on the amazing food trucks and live music 🎵🍔',
    author: mockUsers[1],
    media: [],
    likesCount: 42,
    isLiked: false,
    comments: [],
    createdAt: new Date(Date.now() - 21600000).toISOString(),
  },
];

// Get posts by user ID
export const getPostsByUserId = (userId) => {
  return mockPosts.filter(post => post.author._id === userId);
};

// Get liked posts (mock - returns posts liked by current user)
export const getLikedPosts = (userId) => {
  return mockPosts.filter(post => post.isLiked);
};

// Mock groups data
export const mockGroups = [
  {
    _id: 'group1',
    name: 'Computer Science Club',
    description: 'A community for CS students to share knowledge and collaborate on projects.',
    isPrivate: false,
    isMember: true,
    membersCount: 45,
    createdAt: new Date().toISOString(),
  },
  {
    _id: 'group2',
    name: 'Study Buddies',
    description: 'Find study partners and form study groups for various courses.',
    isPrivate: false,
    isMember: false,
    membersCount: 120,
    createdAt: new Date().toISOString(),
  },
  {
    _id: 'group3',
    name: 'Campus Events',
    description: 'Stay updated with all campus events, workshops, and activities.',
    isPrivate: false,
    isMember: true,
    membersCount: 300,
    createdAt: new Date().toISOString(),
  },
  {
    _id: 'group4',
    name: 'Photography Enthusiasts',
    description: 'Share your best shots and learn photography techniques together.',
    isPrivate: false,
    isMember: false,
    membersCount: 67,
    createdAt: new Date().toISOString(),
  },
  {
    _id: 'group5',
    name: 'Entrepreneurship Hub',
    description: 'For aspiring entrepreneurs to network and share ideas.',
    isPrivate: true,
    isMember: false,
    membersCount: 89,
    createdAt: new Date().toISOString(),
  },
  {
    _id: 'group6',
    name: 'Fitness & Wellness',
    description: 'Stay fit and healthy! Share workout tips and motivation.',
    isPrivate: false,
    isMember: true,
    membersCount: 156,
    createdAt: new Date().toISOString(),
  },
];

// Get group by ID
export const getGroupById = (groupId) => {
  return mockGroups.find(group => group._id === groupId);
};

// Get posts by group ID
export const getPostsByGroupId = (groupId) => {
  return mockPosts.map(post => ({
    ...post,
    group: { _id: groupId },
  }));
};

// Mock notifications data
export const mockNotifications = [
  {
    _id: 'notif1',
    message: 'John Doe liked your post',
    type: 'like',
    read: false,
    postId: 'post1',
    createdAt: new Date(Date.now() - 1800000).toISOString(),
  },
  {
    _id: 'notif2',
    message: 'Jane Smith commented on your post',
    type: 'comment',
    read: false,
    postId: 'post1',
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    _id: 'notif3',
    message: 'Alex Johnson mentioned you in a post',
    type: 'mention',
    read: true,
    postId: 'post2',
    createdAt: new Date(Date.now() - 7200000).toISOString(),
  },
  {
    _id: 'notif4',
    message: 'You have 5 new followers',
    type: 'follow',
    read: false,
    createdAt: new Date(Date.now() - 10800000).toISOString(),
  },
  {
    _id: 'notif5',
    message: 'Sarah Johnson liked your post',
    type: 'like',
    read: true,
    postId: 'post4',
    createdAt: new Date(Date.now() - 14400000).toISOString(),
  },
];

// Check if we should use mock data (when backend is not available)
export const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA === 'true' || 
  !import.meta.env.VITE_API_URL;


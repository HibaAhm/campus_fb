# Campus Social Media Platform - Frontend

A modern, responsive social media platform built for campus communities using React.js, Tailwind CSS, and real-time features. Features dark/light mode, Docker support, and comprehensive mock data for development.

## Features

- 🔐 **Authentication**: Secure login/register with JWT token management
- 📱 **Responsive Design**: Mobile-first approach with Tailwind CSS
- 🌓 **Dark/Light Mode**: Toggle between themes with persistent preference
- 📝 **Posts**: Create, edit, delete posts with image/video support
- ❤️ **Interactions**: Like and comment on posts
- 👥 **Groups**: Create and join groups, share group-specific content
- 🔔 **Real-time Notifications**: Socket.io integration for instant notifications
- 👤 **Profiles**: User profiles with posts, liked content, and comments
- 🎨 **Modern UI**: Clean, accessible interface with smooth animations
- 🐳 **Docker Support**: Containerized deployment ready
- 🎭 **Mock Data**: Full mock data support for development without backend

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework with dark mode
- **Zustand** - Lightweight state management
- **Axios** - HTTP client for API calls
- **Socket.io Client** - Real-time communication
- **React Icons** - Icon library
- **date-fns** - Date formatting utilities

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Docker (optional, for containerized deployment)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory (optional):
```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
VITE_USE_MOCK_DATA=true
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Docker Deployment

#### Quick Start with Docker Compose

```bash
# Build and start the container
docker-compose up -d

# View logs
docker-compose logs -f

# Stop the container
docker-compose down
```

The application will be available at: **http://localhost:3000**

#### Manual Docker Build

```bash
# Build the image
docker build -t campus-social-media .

# Run the container
docker run -p 3000:80 campus-social-media
```

See `DOCKER.md` for detailed Docker instructions.

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

## Dark/Light Mode

The app includes a built-in theme toggle:
- Click the moon/sun icon in the navbar to switch themes
- Theme preference is saved and persists across sessions
- All components support both light and dark modes

## Mock Data

The application includes comprehensive mock data for testing without a backend:

### Test Credentials
- **Email:** `john.doe@university.edu` | **Password:** `password123`
- **Email:** `jane.smith@university.edu` | **Password:** `password123`
- **Email:** `alex.johnson@university.edu` | **Password:** `password123`

### Mock Features
- ✅ 5 sample posts with comments
- ✅ 6 sample groups
- ✅ 5 sample notifications
- ✅ User profiles with followers/following
- ✅ All CRUD operations work with mock data

See `MOCK_DATA_GUIDE.md` for more details.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout/         # Layout components (Navbar, Sidebar, etc.)
│   └── Post/           # Post-related components
├── pages/              # Page components
│   ├── Landing.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Dashboard.jsx
│   ├── Profile.jsx
│   ├── Groups.jsx
│   ├── GroupDetail.jsx
│   ├── Notifications.jsx
│   └── Settings.jsx
├── store/              # Zustand state stores
│   ├── authStore.js
│   ├── postsStore.js
│   ├── groupsStore.js
│   ├── notificationsStore.js
│   └── themeStore.js   # Dark/light mode store
├── utils/              # Utility functions
│   ├── api.js          # API client and endpoints
│   └── mockData.js     # Mock data for development
├── App.jsx             # Main app component with routing
├── main.jsx            # Entry point
└── index.css           # Global styles and Tailwind imports
```

## API Integration

The frontend expects a RESTful API with the following endpoints (see `SETUP.md` for details):

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user

### Posts
- `GET /api/posts/feed` - Get feed posts
- `GET /api/posts/:id` - Get single post
- `POST /api/posts` - Create post
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post
- `POST /api/posts/:id/like` - Like post
- `DELETE /api/posts/:id/like` - Unlike post
- `POST /api/posts/:id/comments` - Add comment
- `DELETE /api/posts/:id/comments/:commentId` - Delete comment

### Users
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update user profile
- `POST /api/users/:id/avatar` - Upload avatar

### Groups
- `GET /api/groups` - Get all groups
- `GET /api/groups/:id` - Get group details
- `POST /api/groups` - Create group
- `POST /api/groups/:id/join` - Join group
- `DELETE /api/groups/:id/leave` - Leave group

### Notifications
- `GET /api/notifications` - Get notifications
- `PUT /api/notifications/:id/read` - Mark as read
- `PUT /api/notifications/read-all` - Mark all as read
- `DELETE /api/notifications/:id` - Delete notification

## Features in Detail

### Authentication Flow
- Login/Register pages with form validation
- JWT token stored in localStorage
- Protected routes for authenticated users
- Automatic token refresh and error handling
- Mock data support for testing

### Dashboard/Feed
- Recent and trending posts toggle
- Create post with text and media
- Infinite scroll (load more button)
- Real-time updates
- Three-column layout (Sidebar, Feed, Trends)

### Profile Page
- User information and bio
- Tabbed view: Posts, Liked Posts, Comments
- Edit profile modal
- Profile picture upload

### Groups
- Group discovery page
- Create groups (public/private)
- Join/leave groups
- Group-specific posts

### Notifications
- Real-time notifications via Socket.io
- Notification bell with unread count
- Mark as read/delete options
- Notification dropdown in navbar

### Dark/Light Mode
- Toggle button in navbar
- Persistent theme preference
- Smooth transitions
- All components support both themes

### Responsive Design
- Mobile-first approach
- Hamburger menu for mobile
- Optimized for tablets and desktops
- Touch-friendly interactions

## Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:
```js
colors: {
  primary: {
    // Your school colors
  }
}
```

### Fonts
The project uses Inter font by default. You can change it in `tailwind.config.js` and `index.html`.

## Environment Variables

- `VITE_API_URL` - Backend API URL (default: http://localhost:5000/api)
- `VITE_SOCKET_URL` - Socket.io server URL (default: http://localhost:5000)
- `VITE_USE_MOCK_DATA` - Force mock data mode (default: auto-detect)

## Development Notes

- The app uses optimistic updates for better UX (likes, comments)
- Error handling is implemented throughout with user-friendly messages
- Loading states use skeleton loaders for better perceived performance
- All forms include client-side validation
- The app is fully responsive and accessible
- Dark mode is fully implemented across all components
- Mock data automatically activates when backend is unavailable

## Docker

See `DOCKER.md` for complete Docker setup and deployment instructions.

## Troubleshooting

See `TROUBLESHOOTING.md` for common issues and solutions.

## Future Enhancements

- Infinite scroll for feed
- Image gallery for multiple images
- Real-time chat for groups
- AI moderation indicators
- Search functionality
- User following/followers
- Post sharing
- Advanced filtering

## License

This project is for educational purposes.

# Quick Setup Guide

## Installation Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment (Optional)**
   Create a `.env` file in the root directory:
   ```
   VITE_API_URL=http://localhost:5000/api
   VITE_SOCKET_URL=http://localhost:5000
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Access the Application**
   Open your browser and navigate to `http://localhost:3000`

## Backend Requirements

This frontend expects a backend API running on `http://localhost:5000` (or your configured URL) with the following endpoints:

### Authentication Endpoints
- `POST /api/auth/login` - Returns `{ user, token }`
- `POST /api/auth/register` - Returns `{ user, token }`
- `POST /api/auth/logout`
- `GET /api/auth/me` - Returns current user object

### Expected Data Structures

**User Object:**
```json
{
  "_id": "string",
  "name": "string",
  "email": "string",
  "studentId": "string",
  "avatar": "string (URL)",
  "bio": "string",
  "createdAt": "ISO date string"
}
```

**Post Object:**
```json
{
  "_id": "string",
  "content": "string",
  "author": { /* User object */ },
  "media": [
    {
      "url": "string",
      "type": "image/jpeg or video/mp4"
    }
  ],
  "likesCount": "number",
  "isLiked": "boolean",
  "comments": [ /* Comment objects */ ],
  "createdAt": "ISO date string"
}
```

**Comment Object:**
```json
{
  "_id": "string",
  "content": "string",
  "author": { /* User object */ },
  "createdAt": "ISO date string"
}
```

**Group Object:**
```json
{
  "_id": "string",
  "name": "string",
  "description": "string",
  "isPrivate": "boolean",
  "isMember": "boolean",
  "membersCount": "number",
  "createdAt": "ISO date string"
}
```

**Notification Object:**
```json
{
  "_id": "string",
  "message": "string",
  "type": "like|comment|mention",
  "read": "boolean",
  "postId": "string (optional)",
  "createdAt": "ISO date string"
}
```

## Socket.io Events

The frontend expects the backend to emit:
- `notification` - When a new notification is created

Socket connection is authenticated using the JWT token in the `auth` object.

## Testing Without Backend

To test the UI without a backend:
1. The app will show errors in the console when API calls fail
2. You can mock API responses using browser DevTools
3. Consider using a tool like MSW (Mock Service Worker) for API mocking

## Common Issues

### Port Already in Use
If port 3000 is in use, Vite will automatically use the next available port.

### CORS Errors
Make sure your backend has CORS enabled for `http://localhost:3000`.

### Socket Connection Fails
- Verify the backend Socket.io server is running
- Check that the token is being sent correctly
- Ensure the backend accepts the token in the `auth` object

## Next Steps

1. Connect to your backend API
2. Customize colors in `tailwind.config.js`
3. Add your school logo/branding
4. Implement additional features as needed



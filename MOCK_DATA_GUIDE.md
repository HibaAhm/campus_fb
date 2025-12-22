# Mock Data Guide

The application now includes mock data support for testing without a backend API.

## Test Credentials

You can log in with any of these test accounts:

### User 1
- **Email:** `john.doe@university.edu`
- **Password:** `password123`
- **Name:** John Doe
- **Student ID:** 12345678

### User 2
- **Email:** `jane.smith@university.edu`
- **Password:** `password123`
- **Name:** Jane Smith
- **Student ID:** 87654321

### User 3
- **Email:** `alex.johnson@university.edu`
- **Password:** `password123`
- **Name:** Alex Johnson
- **Student ID:** 11223344

## How It Works

1. **Automatic Fallback:** The app automatically uses mock data when:
   - The backend API is not available
   - API calls fail
   - `VITE_USE_MOCK_DATA=true` is set in `.env`

2. **Mock Features:**
   - ✅ Login/Register with test accounts
   - ✅ View mock posts in the feed
   - ✅ View mock groups
   - ✅ Create new posts (stored in memory)
   - ✅ Like/comment on posts (stored in memory)
   - ✅ Create new accounts via registration

3. **Data Persistence:**
   - Mock data is stored in browser memory
   - User authentication persists across page refreshes
   - New posts/comments are stored in the Zustand store

## Testing the App

1. **Start the dev server:**
   ```bash
   npm run dev
   ```

2. **Go to the login page:**
   - Navigate to `http://localhost:3000/login`
   - You'll see test credentials displayed on the page

3. **Log in with test credentials:**
   - Use any of the emails above with password `password123`

4. **Explore the app:**
   - View the feed with mock posts
   - Browse groups
   - Create new posts
   - Like and comment on posts
   - View profiles

## Creating New Test Accounts

You can also register new accounts:
1. Go to `/register`
2. Fill in the form (email must end with `.edu`)
3. The new account will be created in mock data
4. You can immediately log in with the new credentials

## Disabling Mock Data

To use a real backend API instead:

1. Set up your backend API at `http://localhost:5000`
2. Create a `.env` file:
   ```
   VITE_API_URL=http://localhost:5000/api
   VITE_SOCKET_URL=http://localhost:5000
   VITE_USE_MOCK_DATA=false
   ```

The app will automatically try the real API first, and only fall back to mock data if the API is unavailable.

## Mock Data Structure

Mock data includes:
- **3 test users** with different profiles
- **3 sample posts** with comments
- **3 sample groups** (Computer Science Club, Study Buddies, Campus Events)

All mock data is defined in `src/utils/mockData.js` and can be customized as needed.




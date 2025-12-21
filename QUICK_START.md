# Quick Start Guide

## Step 1: Install Dependencies

Open your terminal in the project directory and run:

```bash
npm install
```

This will install all required packages (React, Vite, Tailwind CSS, etc.)

## Step 2: Start the Development Server

Run the development server:

```bash
npm run dev
```

You should see output like:
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

## Step 3: Open in Browser

Open your browser and navigate to:
```
http://localhost:3000
```

The application should now be running! 🎉

---

## Other Useful Commands

### Build for Production
```bash
npm run build
```
Creates an optimized production build in the `dist` folder.

### Preview Production Build
```bash
npm run preview
```
Preview the production build locally.

### Run Linter
```bash
npm run lint
```
Check for code quality issues.

---

## Troubleshooting

### Port Already in Use
If port 3000 is already in use, Vite will automatically use the next available port (3001, 3002, etc.). Check the terminal output for the actual URL.

### Dependencies Not Installing
Try deleting `node_modules` and `package-lock.json`, then run `npm install` again:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Backend Connection Issues
The frontend expects a backend API at `http://localhost:5000`. If you don't have a backend yet:
- The app will still run and show the UI
- You'll see errors in the browser console when trying to login/register
- You can test the UI without a backend, but authentication won't work

---

## What You'll See

1. **Landing Page** (if not logged in) - Welcome page with sign in/register options
2. **Login/Register** - Authentication pages
3. **Dashboard** (after login) - Main feed with posts
4. **Profile** - User profile page
5. **Groups** - Browse and create groups
6. **Notifications** - View notifications

Enjoy building your campus social media platform! 🚀



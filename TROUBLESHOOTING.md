# Troubleshooting Guide

## App Not Opening?

### 1. Open Browser Manually
The dev server is running on **http://localhost:3000**

**Open your browser and go to:**
```
http://localhost:3000
```

### 2. Check Browser Console
If the page loads but shows a blank screen:
1. Press `F12` to open Developer Tools
2. Go to the "Console" tab
3. Look for any red error messages
4. Share the error message if you see any

### 3. Common Issues

#### Port Already in Use
If port 3000 is busy, Vite will use the next available port (3001, 3002, etc.)
- Check the terminal output for the actual URL
- It will show: `Local: http://localhost:XXXX`

#### Clear Browser Cache
Sometimes cached files cause issues:
- Press `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac) to hard refresh
- Or clear browser cache manually

#### Check Terminal Output
Look at the terminal where you ran `npm run dev`:
- Should show: `VITE v5.x.x ready in XXX ms`
- Should show: `➜  Local:   http://localhost:3000/`

### 4. Restart Dev Server
If nothing works, restart the server:

1. Stop the server: Press `Ctrl + C` in the terminal
2. Start again: `npm run dev`

### 5. Check for Errors
Run this to check for build errors:
```bash
npm run build
```

If you see errors, share them and we can fix them.



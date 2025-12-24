# Campus Social Media Platform

A full-stack social media platform for campus communities built with React (Vite) and Node.js (Express + TypeScript).

## Project Structure

```
campus_social_media/
├── backend/          # Express.js backend API (TypeScript)
├── campus_fb/       # React frontend (Vite)
└── package.json     # Root package.json for running both servers
```

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (running locally or connection string)
- npm or yarn

## Quick Start

### 1. Install Dependencies

Install root dependencies and all sub-project dependencies:

```bash
npm run install:all
```

Or install them separately:

```bash
# Root dependencies
npm install

# Backend dependencies
cd backend && npm install && cd ..

# Frontend dependencies
cd campus_fb && npm install && cd ..
```

### 2. Set Up Backend Environment Variables

Create a `.env` file in the `backend/` directory:

```bash
cd backend
```

Create `.env` file with the following content:

```env
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:3000
MONGODB_URI=mongodb://localhost:27017/campus_social
JWT_SECRET=your_secret_key_here_change_in_production
JWT_EXPIRE=7d
```

**Note:** Make sure MongoDB is running on your system. If MongoDB is running on a different port or remotely, update `MONGODB_URI` accordingly.

### 3. Start MongoDB

Make sure MongoDB is running:

**Windows:**
```bash
# If MongoDB is installed as a service, it should start automatically
# Or start it manually:
mongod
```

**macOS (with Homebrew):**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
```

### 4. Run Development Servers

From the root directory, run both frontend and backend:

```bash
npm run dev
```

This will start:
- **Frontend**: http://localhost:3000 (Vite dev server)
- **Backend**: http://localhost:5000 (Express API)

## Docker Setup (Alternative)

If you prefer to use Docker, you can run the entire stack with Docker Compose:

### Prerequisites for Docker
- Docker Desktop (or Docker Engine + Docker Compose)
- No need to install Node.js or MongoDB locally

### Quick Start with Docker

**Development mode (with hot reload):**
```bash
# Start MongoDB and Backend in development mode
docker-compose -f docker-compose.dev.yml up

# In another terminal, start frontend locally (or add it to docker-compose.dev.yml)
cd campus_fb && npm run dev
```

**Production mode (all services):**
```bash
# Build and start all services (MongoDB, Backend, Frontend)
docker-compose up --build

# Or run in detached mode
docker-compose up -d
```

**Stop services:**
```bash
docker-compose down

# Remove volumes (clears MongoDB data)
docker-compose down -v
```

### Docker Services

- **MongoDB**: Runs on port `27017`
- **Backend API**: Runs on port `5000`
- **Frontend**: Runs on port `3000` (mapped to container port 80)

### Environment Variables for Docker

You can set environment variables in `docker-compose.yml` or use a `.env` file. For production, make sure to set a strong `JWT_SECRET`:

```bash
# Set JWT_SECRET before starting
export JWT_SECRET=your_strong_secret_key_here
docker-compose up
```

## Available Scripts

### Root Level

- `npm run dev` - Start both frontend and backend concurrently
- `npm run dev:frontend` - Start only the frontend
- `npm run dev:backend` - Start only the backend
- `npm run build` - Build both frontend and backend
- `npm run install:all` - Install all dependencies

### Backend (`backend/`)

- `npm run dev` - Start backend with nodemon (watches for changes)
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Start backend from compiled JavaScript

### Frontend (`campus_fb/`)

- `npm run dev` - Start Vite dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Troubleshooting

### Backend won't start

1. **MongoDB Connection Error**: Make sure MongoDB is running
   ```bash
   # Check if MongoDB is running
   mongosh
   ```

2. **Port Already in Use**: Change the PORT in `backend/.env` if port 5000 is taken

3. **Missing .env file**: Create `backend/.env` with the required environment variables

### Frontend won't start

1. **Port Already in Use**: Vite will automatically use the next available port (3001, 3002, etc.)

2. **Dependencies Missing**: Run `npm install` in the `campus_fb/` directory

### Both servers won't start

1. Make sure all dependencies are installed: `npm run install:all`
2. Check that MongoDB is running
3. Verify `.env` file exists in `backend/` directory

## Development

- Frontend runs on: http://localhost:3000
- Backend API runs on: http://localhost:5000
- API endpoints are proxied from frontend (`/api/*` → `http://localhost:5000/api/*`)

## Production Build

```bash
npm run build
```

This will build both frontend and backend for production deployment.

## License

ISC


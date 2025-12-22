# Docker Setup Guide

## Quick Start

### Build and Run with Docker Compose

```bash
# Build and start the container
docker-compose up -d

# View logs
docker-compose logs -f

# Stop the container
docker-compose down
```

The application will be available at: **http://localhost:3000**

### Build Docker Image Manually

```bash
# Build the image
docker build -t campus-social-media .

# Run the container
docker run -p 3000:80 campus-social-media
```

## Docker Commands

### Development
```bash
# Start in detached mode
docker-compose up -d

# Start and view logs
docker-compose up

# Rebuild after changes
docker-compose up --build
```

### Production
```bash
# Build for production
docker build -t campus-social-media:latest .

# Run with custom port
docker run -p 8080:80 campus-social-media:latest
```

## Environment Variables

You can customize the environment by editing `docker-compose.yml`:

```yaml
environment:
  - VITE_API_URL=http://your-api-url/api
  - VITE_SOCKET_URL=http://your-socket-url
  - VITE_USE_MOCK_DATA=false
```

## Troubleshooting

### Container won't start
```bash
# Check logs
docker-compose logs

# Remove and rebuild
docker-compose down
docker-compose up --build
```

### Port already in use
Change the port mapping in `docker-compose.yml`:
```yaml
ports:
  - "8080:80"  # Use port 8080 instead
```

### Clear Docker cache
```bash
docker system prune -a
```




# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code (if TypeScript source exists)
COPY src/ ./src/
COPY tsconfig.json ./tsconfig.json 2>/dev/null || true

# Build TypeScript (if source exists, otherwise use existing dist)
RUN npm run build 2>/dev/null || echo "Using existing dist folder"

# Production stage
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install production dependencies only
RUN npm ci --only=production

# Copy built application from builder or existing dist
COPY --from=builder /app/dist ./dist
# If dist doesn't exist in builder, copy from local
COPY dist/ ./dist/ 2>/dev/null || true

# Copy environment file template (will be overridden by docker-compose)
COPY .env.example .env 2>/dev/null || true

# Expose port
EXPOSE 5000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:5000/api/health', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})" || exit 1

# Start the server
CMD ["node", "dist/server.js"]




import app from './app';
import { env } from './config/env';
import { connectDatabase } from './config/database';

// Connect to database
connectDatabase().catch((error) => {
  console.error('❌ Failed to connect to MongoDB:', error);
  console.error('💡 Make sure MongoDB is running. You can start it with:');
  console.error('   - Docker: docker-compose -f docker-compose.dev.yml up mongodb');
  console.error('   - Or install MongoDB locally and start the service');
  process.exit(1);
});

// Start server
const server = app.listen(env.PORT, () => {
  console.log(`🚀 Server running on port ${env.PORT} in ${env.NODE_ENV} mode`);
  console.log(`📡 API available at http://localhost:${env.PORT}/api`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('❌ Unhandled Rejection:', err);
  server.close(() => {
    process.exit(1);
  });
});

// Handle SIGTERM
process.on('SIGTERM', () => {
  console.log('👋 SIGTERM received. Shutting down gracefully...');
  server.close(() => {
    console.log('💥 Process terminated');
  });
});



import dotenv from 'dotenv';

dotenv.config();

interface EnvConfig {
  NODE_ENV: string;
  PORT: number;
  FRONTEND_URL: string;
  MONGODB_URI: string;
  JWT_SECRET: string;
  JWT_EXPIRE: string;
}

const getEnvVar = (key: string, defaultValue?: string): string => {
  const value = process.env[key] || defaultValue;
  if (!value) {
    throw new Error(`Environment variable ${key} is not set`);
  }
  return value;
};

export const env: EnvConfig = {
  NODE_ENV: getEnvVar('NODE_ENV', 'development'),
  PORT: parseInt(getEnvVar('PORT', '5000'), 10),
  FRONTEND_URL: getEnvVar('FRONTEND_URL', 'http://localhost:3000'),
  MONGODB_URI: getEnvVar('MONGODB_URI', 'mongodb://localhost:27017/campus_social'),
  JWT_SECRET: getEnvVar('JWT_SECRET', 'fallback_secret_change_in_production'),
  JWT_EXPIRE: getEnvVar('JWT_EXPIRE', '7d'),
};


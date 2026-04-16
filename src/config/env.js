const dotenv = require('dotenv');

dotenv.config();

module.exports = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGO_URI,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  frontendOrigin: process.env.FRONTEND_ORIGIN || '*',
  redisUrl: process.env.REDIS_URL || 'redis://127.0.0.1:6379',
  redisCacheTtl: Number(process.env.REDIS_CACHE_TTL) || 3600,
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
    apiSecret: process.env.CLOUDINARY_API_SECRET,
  },
  openaiApiKey: process.env.OPENAI_API_KEY,
  claudeApiKey: process.env.CLAUDE_API_KEY,
  aiProvider: process.env.AI_PROVIDER || 'openai',
  visionApiKey: process.env.VISION_API_KEY,
  visionProvider: process.env.VISION_PROVIDER || 'google',
};

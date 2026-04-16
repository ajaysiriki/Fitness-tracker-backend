const Redis = require('ioredis');
const env = require('./env');

const redis = new Redis(env.redisUrl, {
  maxRetriesPerRequest: null,
  enableReadyCheck: false,
});

redis.on('error', (error) => {
  // eslint-disable-next-line no-console
  console.error('Redis error:', error.message);
});

module.exports = redis;

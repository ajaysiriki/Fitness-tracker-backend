const mongoose = require('mongoose');
const env = require('./env');

async function connectDB() {
  if (!env.mongoUri) {
    throw new Error('MONGO_URI is required');
  }

  await mongoose.connect(env.mongoUri, {
    autoIndex: env.nodeEnv !== 'production',
  });

  // eslint-disable-next-line no-console
  console.log('✅ MongoDB connected');
}

module.exports = connectDB;

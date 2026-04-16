const { Queue } = require('bullmq');
const env = require('../config/env');

const connection = { url: env.redisUrl };

const mealAnalysisQueue = new Queue('meal-analysis', { connection });

module.exports = {
  mealAnalysisQueue,
  connection,
};

const { Worker } = require('bullmq');
const { connection } = require('./queues');
const { processMealAnalysis } = require('./mealProcessor');

const worker = new Worker('meal-analysis', processMealAnalysis, { connection });

worker.on('completed', (job) => {
  // eslint-disable-next-line no-console
  console.log(`Meal analysis completed for job: ${job.id}`);
});

worker.on('failed', (job, error) => {
  // eslint-disable-next-line no-console
  console.error(`Meal analysis failed for job: ${job?.id}`, error.message);
});

// eslint-disable-next-line no-console
console.log('✅ Bull worker is running');

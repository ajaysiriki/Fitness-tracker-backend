const Meal = require('../models/Meal');
const Recommendation = require('../models/Recommendation');
const { analyzeMealImage } = require('../services/visionService');

async function processMealAnalysis(job) {
  const { mealId, userId } = job.data;
  const meal = await Meal.findById(mealId);
  if (!meal) return;

  const vision = await analyzeMealImage(meal.imageUrl);
  const latestRec = await Recommendation.findOne({ user: userId }).sort({ createdAt: -1 });

  const targetFoods = Object.values(latestRec?.dietPlan || {})
    .join(' ')
    .toLowerCase();

  const matches = vision.items.filter((item) => targetFoods.includes(item));
  const onTrack = matches.length >= Math.ceil(Math.max(1, vision.items.length / 2));

  meal.detectedItems = vision.items;
  meal.caloriesEstimate = vision.caloriesEstimate;
  meal.status = onTrack ? 'on-track' : 'off-track';
  meal.feedback = onTrack
    ? 'Great choice! This meal aligns with your diet plan.'
    : 'Meal is slightly off your diet target. Consider lean protein + fiber balance.';

  await meal.save();
}

module.exports = { processMealAnalysis };

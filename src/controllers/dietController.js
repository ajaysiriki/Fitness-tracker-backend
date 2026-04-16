const Recommendation = require('../models/Recommendation');
const UserProfile = require('../models/UserProfile');
const asyncHandler = require('../utils/asyncHandler');
const redis = require('../config/redis');
const env = require('../config/env');
const { generateAiRecommendation } = require('../services/aiService');
const { calculateDietScore } = require('../services/dietService');
const AppError = require('../utils/appError');

const generateRecommendation = asyncHandler(async (req, res) => {
  const profile = await UserProfile.findOne({ user: req.user._id }).lean();
  if (!profile) throw new AppError('Profile required before generating recommendations', 400);

  const ai = await generateAiRecommendation(profile);
  const saved = await Recommendation.create({
    user: req.user._id,
    provider: ai.provider,
    dietPlan: ai.parsed.dietPlan,
    lifestyleSuggestions: ai.parsed.lifestyleSuggestions || [],
    rawResponse: ai.raw,
  });

  res.status(201).json({ success: true, recommendation: saved });
});

const getLatestRecommendation = asyncHandler(async (req, res) => {
  const recommendation = await Recommendation.findOne({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, recommendation });
});

const scoreDiet = asyncHandler(async (req, res) => {
  const cacheKey = `diet-score:${req.user._id}:${JSON.stringify(req.body)}`;
  const cached = await redis.get(cacheKey);
  if (cached) {
    return res.json({ success: true, source: 'cache', dietScore: JSON.parse(cached) });
  }

  const dietScore = await calculateDietScore(req.user._id, req.body);
  await redis.set(cacheKey, JSON.stringify(dietScore), 'EX', env.redisCacheTtl);

  return res.status(201).json({ success: true, source: 'computed', dietScore });
});

module.exports = { generateRecommendation, getLatestRecommendation, scoreDiet };

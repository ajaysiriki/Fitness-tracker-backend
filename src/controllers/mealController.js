const Meal = require('../models/Meal');
const asyncHandler = require('../utils/asyncHandler');
const { mealAnalysisQueue } = require('../jobs/queues');

const uploadMeal = asyncHandler(async (req, res) => {
  const meal = await Meal.create({
    user: req.user._id,
    imageUrl: req.file.path,
    status: 'pending',
  });

  await mealAnalysisQueue.add('meal-analysis', { mealId: meal._id.toString(), userId: req.user._id.toString() });

  res.status(202).json({ success: true, message: 'Meal submitted for analysis', meal });
});

const getMeal = asyncHandler(async (req, res) => {
  const meal = await Meal.findOne({ _id: req.params.id, user: req.user._id });
  res.json({ success: true, meal });
});

module.exports = { uploadMeal, getMeal };

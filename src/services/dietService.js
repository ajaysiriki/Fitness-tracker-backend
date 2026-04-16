const DietScore = require('../models/DietScore');
const Recommendation = require('../models/Recommendation');

function clampScore(value) {
  return Math.min(100, Math.max(0, Math.round(value)));
}

async function calculateDietScore(userId, dailyInput) {
  const latestRec = await Recommendation.findOne({ user: userId }).sort({ createdAt: -1 });
  const calorieTarget = latestRec?.dietPlan?.calorieTarget || 2000;
  const consumed = Number(dailyInput.caloriesConsumed || 0);

  const calorieDiff = Math.abs(calorieTarget - consumed);
  const calorieAlignment = clampScore(100 - (calorieDiff / calorieTarget) * 100);
  const proteinAdequacy = clampScore((Number(dailyInput.proteinGrams || 0) / 120) * 100);
  const hydration = clampScore((Number(dailyInput.waterLiters || 0) / 3) * 100);
  const consistency = clampScore((Number(dailyInput.mealsLogged || 0) / 4) * 100);

  const score = clampScore(
    calorieAlignment * 0.4 + proteinAdequacy * 0.25 + hydration * 0.2 + consistency * 0.15,
  );

  const explanation = `Diet quality is ${score}/100. Calories alignment: ${calorieAlignment}, protein adequacy: ${proteinAdequacy}, hydration: ${hydration}, consistency: ${consistency}.`;

  const created = await DietScore.create({
    user: userId,
    score,
    explanation,
    factors: { calorieAlignment, proteinAdequacy, hydration, consistency },
  });

  return created;
}

module.exports = { calculateDietScore };

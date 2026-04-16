const UserProfile = require('../models/UserProfile');
const { calculateBMI, calculateTDEE, calculateIdealWeight } = require('../utils/healthCalculations');

async function recalculateMetrics(userId) {
  const profile = await UserProfile.findOne({ user: userId });
  if (!profile) return null;

  const hasRequiredValues = profile.weightKg && profile.heightCm && profile.age && profile.gender;
  if (!hasRequiredValues) return profile;

  profile.healthMetrics = {
    bmi: calculateBMI(profile.weightKg, profile.heightCm),
    tdee: calculateTDEE({
      weightKg: profile.weightKg,
      heightCm: profile.heightCm,
      age: profile.age,
      gender: profile.gender,
      activityLevel: profile.activityLevel,
    }),
    idealWeightKg: calculateIdealWeight(profile.heightCm, profile.gender),
    lastCalculatedAt: new Date(),
  };

  await profile.save();
  return profile;
}

module.exports = { recalculateMetrics };

const ACTIVITY_FACTORS = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  athlete: 1.9,
};

function calculateBMI(weightKg, heightCm) {
  const heightM = heightCm / 100;
  return Number((weightKg / (heightM * heightM)).toFixed(2));
}

function calculateBMR({ weightKg, heightCm, age, gender }) {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  return gender === 'female' ? base - 161 : base + 5;
}

function calculateTDEE(profile) {
  const bmr = calculateBMR(profile);
  const activityFactor = ACTIVITY_FACTORS[profile.activityLevel] || ACTIVITY_FACTORS.moderate;
  return Number((bmr * activityFactor).toFixed(0));
}

function calculateIdealWeight(heightCm, gender) {
  // Devine formula
  const inchesOverFiveFeet = Math.max(0, heightCm / 2.54 - 60);
  const base = gender === 'female' ? 45.5 : 50;
  return Number((base + 2.3 * inchesOverFiveFeet).toFixed(1));
}

module.exports = {
  calculateBMI,
  calculateTDEE,
  calculateIdealWeight,
  ACTIVITY_FACTORS,
};

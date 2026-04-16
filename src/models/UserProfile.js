const mongoose = require('mongoose');

const userProfileSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', unique: true, required: true },
    age: { type: Number, min: 13, max: 100 },
    gender: { type: String, enum: ['male', 'female'], default: 'male' },
    heightCm: { type: Number, min: 100, max: 250 },
    weightKg: { type: Number, min: 30, max: 300 },
    workHours: { type: Number, min: 0, max: 24, default: 8 },
    dietType: { type: String, enum: ['veg', 'non-veg', 'vegan', 'mixed'], default: 'mixed' },
    activityLevel: {
      type: String,
      enum: ['sedentary', 'light', 'moderate', 'active', 'athlete'],
      default: 'moderate',
    },
    bodyImageUrl: String,
    healthMetrics: {
      bmi: Number,
      tdee: Number,
      idealWeightKg: Number,
      lastCalculatedAt: Date,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model('UserProfile', userProfileSchema);

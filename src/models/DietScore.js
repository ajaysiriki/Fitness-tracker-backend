const mongoose = require('mongoose');

const dietScoreSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    score: { type: Number, min: 0, max: 100, required: true },
    explanation: { type: String, required: true },
    factors: {
      calorieAlignment: Number,
      proteinAdequacy: Number,
      hydration: Number,
      consistency: Number,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model('DietScore', dietScoreSchema);

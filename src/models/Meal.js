const mongoose = require('mongoose');

const mealSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    imageUrl: { type: String, required: true },
    detectedItems: [{ type: String }],
    caloriesEstimate: Number,
    status: { type: String, enum: ['pending', 'on-track', 'off-track'], default: 'pending' },
    feedback: String,
  },
  { timestamps: true },
);

module.exports = mongoose.model('Meal', mealSchema);

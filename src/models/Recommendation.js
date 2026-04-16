const mongoose = require('mongoose');

const recommendationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    provider: { type: String, enum: ['openai', 'claude'], required: true },
    dietPlan: { type: Object, required: true },
    lifestyleSuggestions: [{ type: String }],
    rawResponse: { type: Object },
  },
  { timestamps: true },
);

module.exports = mongoose.model('Recommendation', recommendationSchema);

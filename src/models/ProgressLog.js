const mongoose = require('mongoose');

const progressLogSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    date: { type: Date, required: true },
    weightKg: Number,
    completedTasks: [{ type: String }],
    steps: Number,
    waterIntakeL: Number,
    notes: String,
    streakCount: { type: Number, default: 0 },
  },
  { timestamps: true },
);

progressLogSchema.index({ user: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('ProgressLog', progressLogSchema);

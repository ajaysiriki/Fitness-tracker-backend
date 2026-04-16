const ProgressLog = require('../models/ProgressLog');
const asyncHandler = require('../utils/asyncHandler');

const logProgress = asyncHandler(async (req, res) => {
  const date = req.body.date ? new Date(req.body.date) : new Date();

  const previous = await ProgressLog.findOne({ user: req.user._id }).sort({ date: -1 });
  const previousDate = previous?.date ? new Date(previous.date) : null;
  const isConsecutiveDay =
    previousDate &&
    Math.floor((date.setHours(0, 0, 0, 0) - previousDate.setHours(0, 0, 0, 0)) / (1000 * 60 * 60 * 24)) === 1;

  const streakCount = isConsecutiveDay ? previous.streakCount + 1 : 1;

  const log = await ProgressLog.findOneAndUpdate(
    { user: req.user._id, date: new Date(new Date(req.body.date || Date.now()).toDateString()) },
    { ...req.body, date, streakCount, user: req.user._id },
    { new: true, upsert: true },
  );

  res.status(201).json({ success: true, log });
});

const getProgress = asyncHandler(async (req, res) => {
  const logs = await ProgressLog.find({ user: req.user._id }).sort({ date: 1 });
  res.json({ success: true, logs });
});

module.exports = { logProgress, getProgress };

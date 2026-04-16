const UserProfile = require('../models/UserProfile');
const asyncHandler = require('../utils/asyncHandler');
const { recalculateMetrics } = require('../services/healthService');

const upsertProfile = asyncHandler(async (req, res) => {
  const profile = await UserProfile.findOneAndUpdate(
    { user: req.user._id },
    {
      ...req.body,
      user: req.user._id,
      ...(req.file?.path ? { bodyImageUrl: req.file.path } : {}),
    },
    { new: true, upsert: true, setDefaultsOnInsert: true },
  );

  await recalculateMetrics(req.user._id);
  const updated = await UserProfile.findOne({ user: req.user._id });

  res.json({ success: true, profile: updated || profile });
});

const getProfile = asyncHandler(async (req, res) => {
  const profile = await UserProfile.findOne({ user: req.user._id });
  res.json({ success: true, profile });
});

module.exports = { upsertProfile, getProfile };

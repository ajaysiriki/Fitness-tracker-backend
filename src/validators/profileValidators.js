const { body } = require('express-validator');

const upsertProfileValidation = [
  body('age').isInt({ min: 13, max: 100 }).withMessage('Age must be between 13 and 100'),
  body('gender').isIn(['male', 'female']).withMessage('Gender must be male/female'),
  body('heightCm').isFloat({ min: 100, max: 250 }).withMessage('Height must be in cm'),
  body('weightKg').isFloat({ min: 30, max: 300 }).withMessage('Weight must be in kg'),
  body('workHours').optional().isFloat({ min: 0, max: 24 }).withMessage('Work hours invalid'),
  body('dietType').isIn(['veg', 'non-veg', 'vegan', 'mixed']).withMessage('Invalid diet type'),
  body('activityLevel')
    .isIn(['sedentary', 'light', 'moderate', 'active', 'athlete'])
    .withMessage('Invalid activity level'),
];

module.exports = { upsertProfileValidation };

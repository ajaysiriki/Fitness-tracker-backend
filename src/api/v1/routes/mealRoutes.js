const express = require('express');
const auth = require('../../../middleware/authMiddleware');
const upload = require('../../../middleware/upload');
const { uploadMeal, getMeal } = require('../../../controllers/mealController');

const router = express.Router();

router.use(auth);
router.post('/upload', upload.single('mealImage'), uploadMeal);
router.get('/:id', getMeal);

module.exports = router;

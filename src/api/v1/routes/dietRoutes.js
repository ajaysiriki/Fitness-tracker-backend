const express = require('express');
const auth = require('../../../middleware/authMiddleware');
const {
  generateRecommendation,
  getLatestRecommendation,
  scoreDiet,
} = require('../../../controllers/dietController');

const router = express.Router();

router.use(auth);
router.post('/recommendations', generateRecommendation);
router.get('/recommendations/latest', getLatestRecommendation);
router.post('/score', scoreDiet);

module.exports = router;

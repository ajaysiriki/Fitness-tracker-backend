const express = require('express');
const auth = require('../../../middleware/authMiddleware');
const { logProgress, getProgress } = require('../../../controllers/progressController');

const router = express.Router();

router.use(auth);
router.post('/', logProgress);
router.get('/', getProgress);

module.exports = router;
